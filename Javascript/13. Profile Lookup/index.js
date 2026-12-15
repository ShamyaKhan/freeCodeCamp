let contacts = [
  {
    firstName: "Akira",
    lastName: "Laine",
    number: "0543236543",
    likes: ["Pizza", "Coding", "Brownie Points"],
  },
  {
    firstName: "Harry",
    lastName: "Potter",
    number: "0994372684",
    likes: ["Hogwarts", "Magic", "Hagrid"],
  },
  {
    firstName: "Sherlock",
    lastName: "Holmes",
    number: "0487345643",
    likes: ["Intriguing Cases", "Violin"],
  },
  {
    firstName: "Kristian",
    lastName: "Vos",
    number: "unknown",
    likes: ["JavaScript", "Gaming", "Foxes"],
  },
];

function lookUpProfile(name, property) {
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].firstName === name) {
      if (contacts[i].hasOwnProperty(property)) {
        return contacts[i][property];
      } else {
        return "No such property";
      }
    }
  }

  return "No such contact";
}

function lookUpProfile2(name, property) {
  const profile = contacts.filter((contact) => contact.firstName === name);

  if (profile.length === 0) {
    return "No such contact";
  }

  if (!profile[0].hasOwnProperty(property)) {
    return "No such property";
  }

  return profile[0][property];
}
