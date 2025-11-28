export async function fetchEmAll(name) {
  const newPokeObject = await catchEmAll(name);
  console.log(newPokeObject);
  return newPokeObject;
}
export async function catchEmAll(name) {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const pokemon = await response.json();
    return pokemon;
  } catch (error) {
    console.error(error);
  }
}
