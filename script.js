// константы для слайдов
const slidesData = [
    {
        id: 1,
        title: "ROSTOV-ON-DON, ADMIRAL",
        image: "images/Rostov-on-Don Admiral.png",
        alt: "Rostov-on-Don Admiral",
        city: "Rostov-on-Don<br>LCD admiral",
        area: "81 m2",
        time: "3.5 months",
        cost: "Upon request"
    },
    {
        id: 2,
        title: "SOCHI THIEVES",
        image: "images/Sochi Thieves.png",
        alt: "Sochi Thieves",
        city: "Sochi<br>Thieves",
        area: "105 m2",
        time: "4 months",
        cost: "Upon request"
    },
    {
        id: 3,
        title: "ROSTOV-ON-DON PATRIOTIC",
        image: "images/Rostov-on-Don Patriotic.png",
        alt: "Rostov-on-Don Patriotic",
        city: "Rostov-on-Don<br>Patriotic",
        area: "93 m2",
        time: "3 months",
        cost: "Upon request"
    }
];

// Текущий активный слайд
let currentSlide = 0;

// Элементы DOM
const navItems = document.querySelectorAll('.nav-item');
const dots = document.querySelectorAll('.dot-img');
const arrowLeft = document.querySelector('.arrow-img[alt="Previous"]');
const arrowRight = document.querySelector('.arrow-img[alt="Next"]');
const imageContainer = document.querySelector('.image-container img');
const cityElement = document.querySelector('.info-item:nth-child(1) p');
const areaElement = document.querySelector('.info-item:nth-child(2) p');
const timeElement = document.querySelector('.info-item:nth-child(3) p');
const costElement = document.querySelector('.info-item:nth-child(4) p');

// Создаем функцию смены изображения
function updateSlide(slideIndex) {
    const slide = slidesData[slideIndex];
    
    // Обновляем изображение
    imageContainer.src = slide.image;
    imageContainer.alt = slide.alt;
    
    // Обновляем информацию
    cityElement.innerHTML = slide.city;
    areaElement.textContent = slide.area;
    timeElement.textContent = slide.time;
    costElement.textContent = slide.cost;
    
    // Обновляем активные элементы навигации
    updateNavigation(slideIndex);
}

// Функция обновления навигации
function updateNavigation(slideIndex) {
    // Обновляем верхнюю навигацию
    navItems.forEach((item, index) => {
        if (index === slideIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // Обновляем точки
    dots.forEach((dot, index) => {
        if (index === slideIndex) {
            dot.classList.add('active');
            dot.src = "images/dot-active.png";
        } else {
            dot.classList.remove('active');
            dot.src = "images/dot-inactive.png";
        }
    });
    
    // Обновляем текущий слайд
    currentSlide = slideIndex;
}

// Функция переключения на следующий слайд
function nextSlide() {
    const nextIndex = (currentSlide + 1) % slidesData.length;
    updateSlide(nextIndex);
}

// Функция переключения на предыдущий слайд
function prevSlide() {
    const prevIndex = (currentSlide - 1 + slidesData.length) % slidesData.length;
    updateSlide(prevIndex);
}

// Обработчики событий для стрелок
arrowLeft.addEventListener('click', prevSlide);
arrowRight.addEventListener('click', nextSlide);

// Обработчики событий для точек
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        updateSlide(index);
    });
});

// Обработчики событий для верхней навигации
navItems.forEach((navItem, index) => {
    navItem.addEventListener('click', () => {
        updateSlide(index);
    });
});

// Инициализация слайдера
updateSlide(0);

