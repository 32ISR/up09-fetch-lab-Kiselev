const BASE_URL="https://strapi.kitek-pg.ru"
const API_URL = `${BASE_URL}/api/day-z-weapons-kas?populate=*`
const 
API_TOKEN = 'bf565b54479dee6116994db93a954906a7183b5673a26617482ec7e3af014428f621c4515bac1eb13448a733e31935833591c544e6a860a9e1f02606c2a6ab99fa35308d9100bee1eee98da62798b7c04ed71efcbf3c79836a36babbea51448a5aa07c7ae221a1cc5e293b50ee4f424d2466215c28480cd6b6faef0bbee8f981'

const statusEL = document.querySelector("#status")
const cardsEL = document.querySelector("#cards")

function createCard(item){
    return`
    <article class="card">
                    <img
                        class="card__image"
                        src="https://via.placeholder.com/300x200"
                        alt="Название" />
                    <div class="card__body">
                        <h2 class="card__title">${item.name}</h2>
                        <p class="card__text">Калибр: ${item.caliber}</p>
                        <p class="card__text">Урон: ${item.damage}</p>
                        <p class="card__text">Скорострельность: ${item.fireRate} Выстр./мин</p>
                        <div class="card__footer">
                            <span class="card__price">Тип оружия: ${item.typeGun}</span>
                            <span class="badge ${item.hasColorVariants ? 'badge--yes' : 'badge--no'}">
                                ${item.hasColorVariants ? 'Нет вариаций расскраски' : 'Есть вариации расскраски'}
                            </span>
                        </div>
                    </div>
                </article>
    `
}

async function loadDayZWeaponsKA(){
    try{
    statusEL.textContent = 'Загрузка...'
    
    const res = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${API_TOKEN}`
        }
    })

    if(!res.ok){
        throw new Error(`Ошибка запроса: ${res}.status`)
    }

    const data = await res.json()

    console.log(data)

    cardsEL.innerHTML = data.data.map(createCard).join("")
    statusEL.textContent = ""
    } catch (error){
        console.error(error)
        statusEL.textContent = `Не удалось загрузить данные: ${error.message}`
        statusEL.classList.add('status--error')
    }
}

loadDayZWeaponsKA()