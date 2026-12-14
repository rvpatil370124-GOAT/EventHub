const replaceTemplate = (temp, event) => {
  let output = temp.replace(/{%NAME%}/g, event.name);
  output = output.replace(/{%CATEGORY%}/g, event.category);
  output = output.replace(/{%LOCATION%}/g, event.location);
  output = output.replace(/{%DATE%}/g, event.date);
  output = output.replace(/{%DURATION%}/g, event.duration);
  output = output.replace(
    /{%PRICE%}/g,
    event.price === 0 ? "Free" : `₹${event.price}`,
  );
  output = output.replace(/{%TOTAL_SEATS%}/g, event.totalSeats);
  output = output.replace(/{%AVAILABLE_SEATS%}/g, event.availableSeats);
  output = output.replace(/{%ORGANIZER%}/g, event.organizer);
  output = output.replace(/{%DESCRIPTION%}/g, event.description);
  output = output.replace(/{%ID%}/g, event.id);

  return output;
};

module.exports = replaceTemplate;
