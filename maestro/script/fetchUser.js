function getTestUserFromApi() {
  const numberOfPerson = Math.floor(Math.random() * 7) + 4;
  const url = `https://fakerapi.it/api/v1/persons?_quantity=1`;
  const response = http.get(url);

  if (!response.ok) {
    return {
      username: "John Doe",
      email: "john.doe@example.com",
      partySize: numberOfPerson.toString(),
    };
  }

  const data = json(response.body);
  const firstName = data.data[0].firstname;
  const lastName = data.data[0].lastname;
  const email = data.data[0].email;

  return {
    username: `${firstName} ${lastName}`,
    email: email,
    partySize: numberOfPerson.toString(),
  };
}

output.user = getTestUserFromApi();
