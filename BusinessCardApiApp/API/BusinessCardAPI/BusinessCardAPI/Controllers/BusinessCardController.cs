using BusinessCardAPI.Data;
using BusinessCardAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Xml.Linq;
using ZXing;
using ZXing.Common;
using ZXing.Windows.Compatibility;
namespace BusinessCardAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]

    public class BusinessCardController : ControllerBase
    {
        private readonly AppDbContext _context;
        public BusinessCardController(AppDbContext context)
        {
            _context = context;
        }
        [HttpGet]
        public async Task<ActionResult<IEnumerable<BusinessCard>>> GetAll()
        {
            return await _context.BusinessCards.ToListAsync();
        }
        [HttpGet("{id}")]
        public async Task<ActionResult<BusinessCard>> GetById(int id)
        {
            var card = await _context.BusinessCards.FindAsync(id);
            if (card == null)
                return NotFound();

            return card;
        }
        [HttpPost]
        public async Task<ActionResult<BusinessCard>> Create(BusinessCard card)
        {
            if (!string.IsNullOrEmpty(card.PhotoBase64))
            {
                var bytes = Convert.FromBase64String(card.PhotoBase64.Split(',').Last());
                if (bytes.Length > 1_000_000)
                    return BadRequest("Photo must be under 1MB.");
            }

            _context.BusinessCards.Add(card);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = card.Id }, card);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, BusinessCard card)
        {
            if (id != card.Id)
                return BadRequest();

            _context.Entry(card).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var card = await _context.BusinessCards.FindAsync(id);
            if (card == null)
                return NotFound();

            _context.BusinessCards.Remove(card);
            await _context.SaveChangesAsync();
            return NoContent();
        }
        [HttpGet("filter")]
        public async Task<ActionResult<IEnumerable<BusinessCard>>> Filter(
            [FromQuery] string? name,
            [FromQuery] string? gender,
            [FromQuery] DateTime? dob,
            [FromQuery] string? phone,
            [FromQuery] string? email)
        {
            var query = _context.BusinessCards.AsQueryable();

            if (!string.IsNullOrEmpty(name))
                query = query.Where(x => x.Name.Contains(name));

            if (!string.IsNullOrEmpty(gender))
                query = query.Where(x => x.Gender == gender);

            if (dob.HasValue)
            {
                query = query.Where(x => x.DateOfBirth.HasValue &&
                                         x.DateOfBirth.Value.Date == dob.Value.Date);
            }


            if (!string.IsNullOrEmpty(phone))
                query = query.Where(x => x.Phone.Contains(phone));

            if (!string.IsNullOrEmpty(email))
                query = query.Where(x => x.Email.Contains(email));

            return await query.ToListAsync();
        }
        [HttpPost("import/csv")]
        public ActionResult<List<BusinessCard>> ImportCsv(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            var cards = new List<BusinessCard>();

            using (var reader = new StreamReader(file.OpenReadStream()))
            {
                string? line;
                while ((line = reader.ReadLine()) != null)
                {
                    var parts = line.Split(',');

                    if (parts.Length < 6)
                        continue;

                    cards.Add(new BusinessCard
                    {
                        Name = parts[0],
                        Gender = parts[1],
                        DateOfBirth = DateTime.TryParse(parts[2], out var dob) ? dob : null,
                        Email = parts[3],
                        Phone = parts[4],
                        Address = parts[5],
                        PhotoBase64 = ""
                    });
                }
            }

            return cards;
        }
        [HttpPost("import/xml")]
        public ActionResult<List<BusinessCard>> ImportXml(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            var cards = new List<BusinessCard>();

            var xml = XDocument.Load(file.OpenReadStream());

            foreach (var item in xml.Descendants("Card"))
            {
                cards.Add(new BusinessCard
                {
                    Name = item.Element("Name")?.Value,
                    Gender = item.Element("Gender")?.Value,
                    DateOfBirth = DateTime.TryParse(item.Element("DateOfBirth")?.Value, out var dob) ? dob : null,
                    Email = item.Element("Email")?.Value,
                    Phone = item.Element("Phone")?.Value,
                    Address = item.Element("Address")?.Value,
                    PhotoBase64 = item.Element("PhotoBase64")?.Value
                });
            }

            return cards;
        }
        [HttpPost("bulk")]
        public async Task<ActionResult> SaveBulk([FromBody] List<BusinessCard> cards)
        {
            if (cards == null || cards.Count == 0)
                return BadRequest(new { message = "No data received" });

            await _context.BusinessCards.AddRangeAsync(cards);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Saved successfully" });
        }

        [HttpGet("export/csv")]
        public IActionResult ExportCsv()
        {
            var cards = _context.BusinessCards.ToList();

            var lines = new List<string>();
            lines.Add("Name,Gender,DateOfBirth,Email,Phone,Address");

            foreach (var c in cards)
            {
                lines.Add($"{c.Name},{c.Gender},{c.DateOfBirth:yyyy-MM-dd},{c.Email},{c.Phone},{c.Address}");
            }

            var csv = string.Join("\n", lines);
            var bytes = System.Text.Encoding.UTF8.GetBytes(csv);

            return File(bytes, "text/csv", "BusinessCards.csv");
        }
        [HttpGet("export/xml")]
        public IActionResult ExportXml()
        {
            var cards = _context.BusinessCards.ToList();

            var xml = new XElement("BusinessCards",
                cards.Select(c =>
                       new XElement("Card",
                       new XElement("Name", c.Name),
                       new XElement("Gender", c.Gender),
                       new XElement("DateOfBirth", c.DateOfBirth?.ToString("yyyy-MM-dd")),
                       new XElement("Email", c.Email),
                       new XElement("Phone", c.Phone),
                       new XElement("Address", c.Address),
                       new XElement("PhotoBase64", c.PhotoBase64 ?? "")
                    )
                )
            );

            var bytes = System.Text.Encoding.UTF8.GetBytes(xml.ToString());
            return File(bytes, "application/xml", "BusinessCards.xml");
        }
        [HttpPost("import/qr")]
        public ActionResult<BusinessCard> ImportFromQr(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest(new { message = "No file uploaded." });

            using var ms = new MemoryStream();
            file.CopyTo(ms);

            ms.Position = 0; 

            using var bmp = new System.Drawing.Bitmap(ms);
            var source = new BitmapLuminanceSource(bmp);
            var bin = new BinaryBitmap(new HybridBinarizer(source));
            var reader = new MultiFormatReader();
            var result = reader.decode(bin);

            if (result == null)
                return BadRequest(new { message = "QR unreadable." });

            string text = result.Text;

            var parts = text.Split('|');
            if (parts.Length != 6)
                return BadRequest(new { message = "Invalid QR format." });

            return Ok(new BusinessCard
            {
                Name = parts[0],
                Gender = parts[1],
                DateOfBirth = DateTime.TryParse(parts[2], out var dob) ? dob : null,
                Email = parts[3],
                Phone = parts[4],
                Address = parts[5]
            });
        }




    }
}
