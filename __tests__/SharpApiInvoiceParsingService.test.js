const { SharpApiInvoiceParsingService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiInvoiceParsingService', () => {
  test('posts the file to /finance/parse_invoice and returns the status URL', async () => {
    const service = new SharpApiInvoiceParsingService('test-api-key');
    const response = { data: { status_url: 'https://sharpapi.com/api/v1/finance/parse_invoice/job/status/abc' } };
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const statusUrl = await service.parseInvoice('/tmp/invoice.pdf');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/finance/parse_invoice', {}, '/tmp/invoice.pdf');
    expect(statusUrl).toBe(response.data.status_url);
  });

  test('sends the package version in the User-Agent', () => {
    const service = new SharpApiInvoiceParsingService('test-api-key');

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-invoice-parsing/${version}`);
  });
});
