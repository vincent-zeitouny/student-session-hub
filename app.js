const form = document.querySelector('#booking-form');
const dateInput = document.querySelector('#date');
const durationInput = document.querySelector('#duration');
function validateDuration(){
 const value=durationInput.value;
 const parts=/^(\d{2}):(\d{2})$/.exec(value);
 const minutes=parts?Number(parts[1])*60+Number(parts[2]):NaN;
 durationInput.setCustomValidity(value && (!parts || Number(parts[2])>59 || minutes<1 || minutes>600)?'Choose a duration between 00:01 and 10:00.':'');
}
durationInput.addEventListener('input',validateDuration);
function beirutToday(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Beirut',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const get=t=>parts.find(p=>p.type===t).value;return `${get('year')}-${get('month')}-${get('day')}`;}
dateInput.min=beirutToday();
document.querySelectorAll('[data-course], [data-instructor]').forEach(button=>button.addEventListener('click',()=>{const type=button.dataset.course?'course':'instructor';document.getElementById(type).value=button.dataset[type];document.querySelector('#booking').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}));
form.addEventListener('submit',event=>{event.preventDefault();dateInput.min=beirutToday();validateDuration();if(!form.reportValidity())return;const name=document.querySelector('#name').value.trim();if(!name){document.querySelector('#name').setCustomValidity('Please enter your name.');document.querySelector('#name').reportValidity();return;}const instructor=document.querySelector('#instructor').value;const phone={'Vincent Zeitouny':'96171114421','Elie Bassil':'96171862209','Ralph Haber':'96171799965'}[instructor];const course=document.querySelector('#course').value;const date=dateInput.value;const time=document.querySelector('#time').value;const [hours,minutes]=durationInput.value.split(':').map(Number);const duration=[hours?`${hours} hour${hours===1?'':'s'}`:'',minutes?`${minutes} minute${minutes===1?'':'s'}`:''].filter(Boolean).join(' ');const notes=document.querySelector('#notes').value.trim();const message=`Hello ${instructor}, I’m ${name}. I’d like to request a tutoring session.\n\nCourse: ${course}\nPreferred date: ${date}\nPreferred time: ${time} (Lebanon time)\nSession duration: ${duration}${notes?'\nTopics / questions: '+notes:''}\n\nCould you please confirm your availability, session format, and pricing?`;const url=`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Open your WhatsApp request';const status=document.querySelector('#status');status.replaceChildren('Your request is ready. Send it in WhatsApp to contact your instructor. ',link);window.open(url,'_blank','noopener,noreferrer');});
document.querySelector('#name').addEventListener('input',event=>event.target.setCustomValidity(''));
