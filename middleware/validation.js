// ez mind lab3 server.js-bol van csak levalasztottam kulon fileba
// igaz, ha az ertek hianyzik vagy csak szokozbol all
export function isBlank(value) {
  return !value || value.trim() === '';
}

// a szoveges mezok ellenorzese: hibauzenetet ad vissza, vagy ures szoveget(Upload)
export function validateFields(body) {
  const year = Number(body.year);

  if (isBlank(body.title)) {
    return 'Title is required.';
  }
  if (!Number.isInteger(year) || year < 1500 || year > 2026) {
    return 'The year must be an integer between 1500 abd 2026';
  }
  if (isBlank(body.description)) {
    return 'Description is required';
  }
  if (isBlank(body.genre)) {
    return 'The genre is required';
  }
  return '';
}

// a boritokep ellenorzese(Upload)
export function validateCover(file) {
  if (!file) {
    return 'The cover is mandatory';
  }
  if (!file.mimetype.startsWith('image/')) {
    return 'The cover must be an image, stop playin';
  }
  return '';
}

export function validateReview(body) {
  const rating = Number(body.rating);
  const userId = Number(body.userId);
  if (!Number.isInteger(userId) || userId < 1) {
    return 'Please pick a user';
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
    return 'The rating must be an integer between 1 and 10';
  }
  if (isBlank(body.review)) {
    return 'Dont leave a review without expressing your opinion!';
  }
  return '';
}

export function readQuery(value) {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim();
}

export function validateSearch(params) {
  const hasMin = !isBlank(params.minYear);
  const hasMax = !isBlank(params.maxYear);

  if (hasMin && !Number.isInteger(Number(params.minYear))) {
    return 'Minimum year must be an integer';
  }
  if (hasMax && !Number.isInteger(Number(params.maxYear))) {
    return 'Maximum year must be an integer';
  }
  if (hasMin && hasMax && Number(params.minYear) > Number(params.maxYear)) {
    return 'The minimum year cant be higher than the maximum, what are you on? Lock in.';
  }
  return '';
}
