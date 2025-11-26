const formatBrandName = () => {
  return "WorkDesk VA";
};

// Function to format a title with the brand name
const formatTitleWithBrand = (title) => {
  const brandName = formatBrandName();
  return title.replace(/WorkdeskVA|Workdesk VA|Work Desk VA/g, brandName);
};

export { formatBrandName, formatTitleWithBrand };