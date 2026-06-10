let events = [
    {
        name: "Tech Conference",
        date: "2026-07-20",
        description: "Annual technology conference."
    },
    {
        name: "Sports Gala",
        date: "2026-05-15",
        description: "University sports competition."
    },
    {
        name: "Career Fair",
        date: "2026-08-10",
        description: "Meet recruiters and companies."
    }
];

const eventList = document.getElementById("eventList");
const form = document.getElementById("eventForm");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

function displayEvents(filteredEvents = events){

    eventList.innerHTML = "";

    filteredEvents.forEach((event,index)=>{

        const card = document.createElement("div");
        card.classList.add("event-card");

        const today = new Date();
        const eventDate = new Date(event.date);

        if(eventDate < today){
            card.classList.add("past");
        }else{
            card.classList.add("upcoming");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button class="delete-btn"
            onclick="deleteEvent(${index})">
            Delete
            </button>
        `;

        eventList.appendChild(card);
    });
}

function deleteEvent(index){
    events.splice(index,1);
    displayEvents();
}

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name =
    document.getElementById("eventName").value.trim();

    const date =
    document.getElementById("eventDate").value;

    const description =
    document.getElementById("eventDescription").value.trim();

    if(!name || !date || !description){
        warning.textContent =
        "Please fill all fields!";
        return;
    }

    warning.textContent = "";

    events.push({
        name,
        date,
        description
    });

    events.sort((a,b)=>
        new Date(a.date)-new Date(b.date)
    );

    displayEvents();

    form.reset();
});

searchInput.addEventListener("keyup", function(){

    let keyword = searchInput.value.toLowerCase();

    let filtered = events.filter(event =>
        event.name.toLowerCase().includes(keyword)
        ||
        event.date.includes(keyword)
    );

    displayEvents(filtered);
});

events.sort((a,b)=>
    new Date(a.date)-new Date(b.date)
);

displayEvents();