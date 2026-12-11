-- a tablakat es a felhasznalokat a docker compose hozza letre az elso inditaskor, a movieguy user a compose.yaml-bol jon
CREATE TABLE movies (
    movieID INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL, -- halal arra aki ennel hosszabb cimet ad egy filmnek, ugyse nezne meg senki
    releaseYear INT NOT NULL CHECK (releaseYear BETWEEN 1500 AND 2026),
    genre VARCHAR(100) NOT NULL,
    description VARCHAR(1000) NOT NULL,
    coverFile VARCHAR(255) NOT NULL
);

CREATE TABLE users (
    userID INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE reviews (
    reviewID INT AUTO_INCREMENT PRIMARY KEY,
    movieID INT NOT NULL,
    userID INT NOT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 10),
    reviewText VARCHAR(1000) NOT NULL,
    CONSTRAINT FK_reviews_users FOREIGN KEY (userID) REFERENCES users(userID),
    CONSTRAINT FK_reviews_movies FOREIGN KEY (movieID) REFERENCES movies(movieID)
);

INSERT INTO users (name) VALUES ("alice"), ("bob"), ("carol");