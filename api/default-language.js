const middleEastCountries = new Set([
  'AE', 'BH', 'CY', 'EG', 'IL', 'IQ', 'IR', 'JO', 'KW',
  'LB', 'OM', 'PS', 'QA', 'SA', 'SY', 'TR', 'YE',
]);

export function GET(request) {
  const country = request.headers.get('x-vercel-ip-country');
  return Response.json(
    { language: middleEastCountries.has(country) ? 'ar' : 'en' },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
