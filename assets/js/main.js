/*MENU */


// Menu show


// Menu hidden


// change background header
const scrollHeader=()=>{
    const header = document.getElementById('header');

    this.scrollY >= 50 

     ?header.classList.add('bg-header')
     : header.classList.remove('bg-header');
};

window.addEventListener('scroll', scrollHeader);


// remove menu mobile


// scroll sections active link
const sections = document.querySelectorAll('section[id]');

const scrollActive = ()=>{
    const scrollY = window.pageYOffset;

    sections.forEach((current) =>{
        const sectionHeight = current.offsetHeight,
        sectionTop = current.offsetTop - 58,
        sectionId = current.getAttribute('id'),
        sectionsClass = document.querySelector('.nav-menu a[href*=' + sectionId + ']');

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link')
        }else{
            sectionsClass.classList.remove('active-link')
        }
    });

};
window.addEventListener('scroll',scrollActive);


// show scroll up
const scrollUp=()=>{
    const scrollUp = document.getElementById('scroll-up');

    this.scrollY >= 350 

     ? scrollUp.classList.add('show-scroll')
     : scrollUp.classList.remove('show-scroll');
};

window.addEventListener('scroll', scrollUp);


// scroll reveal animation 

const sr = ScrollReveal({
    origin:'top',
    distance:'60px',
    duration:2500,
    dealy:400,

});

sr.reveal(`.home-data ,.footer-container, .footer-group`);
sr.reveal(`.home-img` ,{delay:700 ,origin:'bottom'});
sr.reveal(`.logo-img, .program-card, .pricing-card`,{interval:100});
sr.reveal(`.choose-group, .calculate-content` ,{origin:'left'});
sr.reveal(`.choose-content, .calculate img` ,{origin:'right'});







// calculate BMI

const calculateForm = document.getElementById('calculate-form'),
calculateCm = document.getElementById('calculate-cm'),
calculatekg = document.getElementById('calculate-kg'),
calculateMessage = document.getElementById('calculate-message');

const calculateBmi = (e)=>{
    e.preventDefault();

    if(calculateCm.value === '' || calculatekg.value === ''){
        calculateMessage.classList.add('color-red')
        calculateMessage.classList.remove('color-red')

        calculateMessage.textContent = 'Fill in the Height and Weight'

        setTimeout(()=>{
            calculateMessage.textContent='';
        },3000)
    }else{
        const cm = calculateCm.value / 100,
        kg = calculatekg.value,
        bmi=Math.round(kg/(cm*cm));

        if(bmi < 18.5){
            calculateMessage.classList.add('color-first');
            calculateMessage.textContent = `Your BMI is ${bmi} and you are skinny`;
        }else if(bmi<25){
             calculateMessage.classList.add('color-first');
            calculateMessage.textContent = `Your BMI is ${bmi}  and you are healthy`;

        }else{
             calculateMessage.classList.add('color-first');
            calculateMessage.textContent = `Your BMI is ${bmi}  and you are overweight`;
        }

        calculateCm.value='';
        calculatekg.value='';

          setTimeout(()=>{
            calculateMessage.textContent='';
        },4000)

    }
};


calculateForm.addEventListener('submit',calculateBmi)

