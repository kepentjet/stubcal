# Contributing

Pull requests that add new ticket formats are welcome: other cinemas, other transport, events, or any other ticket with a date and time.

## Help with testing

Showtime, Ambassador, Miramar and in89 haven't had real testing yet. If you have a ticket from one of them, try it and open an issue or pull request with what came out right and wrong.

## Adding a format

Most of the work is in `Code.gs`.

| Where | What to change |
| --- | --- |
| `readTickets` | Describe the ticket in the prompt and add its type to `properties.type.enum`. Add any new fields to `fields` |
| `CINEMAS`, `properties.chain.enum` | Add a cinema branch. For a new chain, also add it to the enum and the prompt |
| `rejection` | Reject versions of the ticket that shouldn't become events |
| `toDraft` | Build the title, location, start and end. Add a message to `problems` for anything that couldn't be read. Today, any type other than a movie or train gets a blank title |
| `makeNotes` | Format the details, such as seat and hall |

The editor in `Index.html` works from the draft, so a new format usually needs no changes there.

Fork the repository, make the change on a branch, test it in your own Apps Script project, and open a pull request. Say which ticket it reads and what you tested.

## Keep private data out

Don't commit API keys or photos of real tickets. If a sample image helps, cover the QR code, booking number and any personal details.
