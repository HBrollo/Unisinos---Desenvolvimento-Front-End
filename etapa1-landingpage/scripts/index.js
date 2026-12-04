//Popular usuários
async function getUsers()
{
    const confiaSection = document.querySelector('.confia')
    const url = "https://jsonplaceholder.typicode.com/users"
    const buscando = document.getElementById('buscando')
    buscando.remove();
    try
    {
        const response = await fetch(url);
            { 
                const data = await response.json();

                for (let i = 0; i < 4; i++)
                    {
                        let newUser = document.createElement("h3");
                        newUser.textContent = data[i].name;
                        console.log(data);
                        confiaSection.appendChild(newUser);
                    }    
            }
    }
    catch
    {
        const errorSection = document.createElement("h3")
        errorSection.textContent = ("Houve um erro. Tente novamente mais tarde.")
        confiaSection.appendChild()
    }
} 

setTimeout(getUsers, 2000);


// Botão de Envio
const form = document.querySelector('form')
const submitBtn = document.querySelector('input[type="submit"]');
submitBtn.value = 'Contate';

form.addEventListener("submit", (event) =>
    {
        submitBtn.disabled = true;
        submitBtn.value = "Aguarde..."
        event.preventDefault();
        setTimeout(enableButton, 2000)
    })

function enableButton()
{
    submitBtn.disabled = false;
    submitBtn.value = 'Contate';
}

