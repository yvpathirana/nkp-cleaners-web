const largeJobCutoff = '2,000 sq. ft.';
export const largeJobPrice = (rate: number) => `From Rs. ${rate} per sq. ft. for jobs over ${largeJobCutoff}`;
export const smallJobQuote = `${largeJobCutoff} or less: One fixed quote based on the package, site condition and work required.`;
