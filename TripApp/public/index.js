const wraps = document.getElementById("wrapper");
const errors = document.getElementById("error");
const tripDiv = document.getElementById("trips");
let tripList = [];
let activeMap = null;

async function tripPage() 
{
    wraps.innerHTML = `
            <div id="error" class="error"></div>
            <header>
                <h1>
                    TRIPWEB
                </h1>
            </header>
            <div id="trips" class="card"></div>
            <div class="card">
                <button onclick="setParams()">Create Trip</button>
            </div>
    `;
    const tripDiv = document.getElementById("trips");
    const errorDiv = document.getElementById("error");
    try 
    {
        const response = await fetch("/api/Trips");
        if(!response.ok) 
        {
            throw new Error(`Server returned ${response.status}`);
        }
        const tripList = await response.json();
        tripDiv.innerHTML = tripList.map(t => `
                                                    <button id = "tripButton" onclick = "loadTripPage(${t.id})">${t.Title}</button>
                                                    <button class = "delete" id = "delTrip" onclick = "deleteTrip(${t.id})">Delete</button>
                                                `).join("");
    } 
    catch(err) 
    {
        console.log("Failed to load Trips:", err);
        errorDiv.innerHTML = `<h2>Failed to load Trips</h2>`;
    }
}

async function setParams() 
{
    wraps.innerHTML = `
        <main>
            <header>
                <h1>Create Trip</h1>
            </header>
            <div class = "card">
                <input type = "param" id = "name" placeholder = "Trip Name">
            </div>
            <div class = "card">
                <input type = "date" id = "Startdate" data-placeholder = "MM/DD/YYYY" required>
            </div>
            <div class = "card">
                <input type = "date" id = "Enddate" data-placeholder = "MM/DD/YYYY" required>
            </div>
            <div class = "card">
                <button onclick = "createTrip()">Create Trip</button>
            </div>
            <div class="card">
                <button onclick="tripPage()">Back</button>
            </div>
        </main>
    `;
}

async function createTrip() 
{
    const name = document.getElementById("name").value;
    const startdate = document.getElementById("Startdate").value;
    const enddate = document.getElementById("Enddate").value;
    if(!name || !startdate || !enddate) 
    {
        document.getElementById("error").innerHTML = '<h2>Please fill in all fields</h2>';
        return;
    }
    try
    {
        const response = await (fetch("/api/Trips", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                Title: name,
                startDate: startdate,
                endDate: enddate
                //createdAt: timestamp made
            })
        }));
        const result = await response.json();
        if(!response.ok) 
        {
            throw new Error(result.error || "Creation Failed");
        }
        tripPage();
    }
    catch(err) 
    {
        console.error("Failed to add trip:", err);
        wraps.innerHTML = `
        <main>
            <header>
                <h1>Create Trip</h1>
            </header>
            <div id = "error" class = "error">
                <header>
                    <h2>Failed to add trip</h2>
                </header>
            </div>
            <div class = "card">
                <input type = "param" id = "name" placeholder = "Trip Name">
            </div>
            <div class = "card">
                <input type = "date" id = "Startdate" data-placeholder = "MM/DD/YYYY" required>
            </div>
            <div class = "card">
                <input type = "date" id = "Enddate" data-placeholder = "MM/DD/YYYY" required>
            </div>
            <button onclick = "createTrip()">
                Create Trip
            </button>
        </main>
        `;
    }
}

async function saveNotes(tripId, dayNumber) 
{
    const notesInp = document.getElementById("note").value;
    const errorDiv = document.getElementById("error");
    try 
    {
        const response = await fetch(`/api/Trips/${tripId}/days/${dayNumber}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ notes: notesInp })
        });
        const result = await response.json();
        if(!response.ok) 
        {
            throw new Error(result.error || "Note save failed");
        }
        loadTripPage(tripId);
    } 
    catch(err) 
    {
        console.error("Failed to save notes:", err);
        errorDiv.innerHTML = `<header><h2>Failed to save notes</h2></header>`;
    }
}

async function pullDay(tripId, dayNumber) 
{
    let day;
    try 
    {
        const response = await fetch(`/api/Trips/${tripId}/days/${dayNumber}`);
        if(!response.ok) 
        {
            throw new Error(`Server returned ${response.status}`);
        }
        day = await response.json();
    }
    catch(err) 
    {
        console.log("Failed to load single day: ", err);
    }
    return day;
}

async function fetchDays(id) 
{
    let dayList = [];
    try 
    {
        const response = await fetch(`/api/days/${id}`);
        if(!response.ok) 
        {
            throw new Error(`Server returned ${response.status}`);
        }
        dayList = await response.json();
        console.log(dayList);
    } 
    catch(err) 
    {
        console.log("Failed to load Days:", err);
    }
    return dayList;
}

async function fetchTrip(id) 
{
    let trip = "";
    try 
    {
        const response = await fetch(`/api/Trips/${id}`);
        if(!response.ok) 
        {
            throw new Error(`Server returned ${response.status}`);
        }
        trip = await response.json();
    }
    catch(err) 
    {
        console.log("Failed to load Trip: ", err);
        const errorDiv = document.getElementById("error");
        errorDiv.innerHTML = `<h2> Failed to load Trip </h2>`
    }
    return trip;
}

async function fetchActivities(id) 
{
    let activ = [];
    try 
    {
        const response = await fetch(`/api/activities/${id}`);
        if(!response.ok) 
        {
            throw new Error(`Server returned ${response.status}`);
        }
        activ = await response.json();
    }
    catch(err) 
    {
        console.log("Failed to load Activities: ", err);
        const errorDiv = document.getElementById("error");
        errorDiv.innerHTML = `<h2>Failed to load activities</h2>`
    }
    return activ;
}

async function fetchRestaurants(id) 
{
    let rests = [];
    try
    {
        const response = await fetch(`/api/restaurants/${id}`);
        if(!response.ok) 
        {
            throw new Error(`Server returned ${response.status}`);
        }
        rests = await response.json();
    }
    catch(err) 
    {
        console.log("Failed to load restuarants: ", err);
        const errorDiv = document.getElementById("error");
        errorDiv.innerHTML = `<h2>Failed to load activities</h2>`
    }
    return rests;
}

async function getCurrentLocation() 
{
    return new Promise((resolve, reject) => {
        if(!navigator.geolocation) 
        {
            reject(new Error("Geolocation is not supported by this browser"));
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (position) => resolve({
                lat: position.coords.latitude,
                lng: position.coords.longitude
            }),
            (err) => reject(err),
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000
            }
        );
    });
}

async function loadFoodPage(id) 
{
    wraps.innerHTML = `<div id = "error" class = "error"></div>
        <header>
            <h1> Restaurants </h1>
        </header>
        <div class = "card">
            <button onclick = "createRestaurant(${id})">Add Restaurant</button>
        </div>
        <div class="card">
            <button onclick="loadTripPage(${id})">Back</button>
        </div>
        <div class = "card" id = "rests"></div>
        `;

    const errorDiv = document.getElementById("error");
    try 
    {
        const rests = await fetchRestaurants(id);
        const me = await getCurrentLocation();
        const sorted = sortByCloseness(me.lat, me.lng, rests);
        document.getElementById("rests").innerHTML = sorted.map(r => `
            <div class="restCard">
                <h3>${r.restName}</h3>
                <p>${r.distance == null ? "" : r.distance.toFixed(1) + " mi away"}</p>
                <p>${r.notes ?? ""}</p>
                <button onclick = "window.location.href ='${r.location}'" class = "linkBtn">Directions</button>
                <button onclick = "window.location.href ='${r.webpage}'" class = "linkBtn">Website</button>
                <button class = "delete" onclick = "editRest(${id}, ${r.id})">Edit</button>
            </div>
        `).join("");
    } 
    catch(err) 
    {
        if(err.code === 1) 
        {
            errorDiv.innerHTML = "<h2>Location permission denied</h2>";
        } 
        else 
        {
            errorDiv.innerHTML = "<h2>Could not get your location</h2>";
        }
    }
}

function stopMapLocate() 
{
    if(activeMap) 
    {
        activeMap.stopLocate();
        activeMap.remove();
        activeMap = null;
    }
}

async function activityRestMap(id) 
{
    wraps.innerHTML = `
        <div id="map"></div>
        <button class="mapBack" onclick="stopMapLocate(); loadTripPage(${id})">Back</button>
        <button class="mapBack mapFit" onclick="fitAll()">All pins</button>
        <div id="error" class="error mapError"></div>
        `;

    const errorDiv = document.getElementById("error");

    const map = L.map('map', { zoomControl: false }).setView([34.05, -118.25], 10);
    activeMap = map;
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    const [activities, restaurants] = await Promise.all([fetchActivities(id), fetchRestaurants(id)]);

    const markers = [];

    activities
        .filter(a => a.lat != null && a.lng != null)
        .forEach(a => {
            markers.push(
                L.marker([a.lat, a.lng])
                    .addTo(map)
                    .bindPopup(`
    <b>${a.activityName}</b><br>
    ${a.notes ?? ""}<br>
    <button onclick="window.location.href='${a.location}'" class="linkBtn">Directions</button>
`)
            );
        });

    restaurants
        .filter(r => r.lat != null && r.lng != null)
        .forEach(r => {
            markers.push(
                L.circleMarker([r.lat, r.lng], { color: "red" })
                    .addTo(map)
                    .bindPopup(`
    <b>${r.restName}</b><br>
    ${r.notes ?? ""}<br>
    <button onclick="window.location.href='${r.location}'" class="linkBtn">Directions</button>
    <button onclick="window.location.href='${r.webpage}'" class="linkBtn">Website</button>
`)
            );
        });

    const fitPins = () => {
        if(markers.length) 
        {
            map.fitBounds(L.featureGroup(markers).getBounds().pad(0.2));
        }
    };
    window.fitAll = fitPins;

    const youIcon = L.divIcon({
        className: 'youMarker',
        iconSize: [18, 18],
        iconAnchor: [9, 9]
    });

    let youMarker = null;
    let youAccuracy = null;
    let centered = false;
    let fellBack = false;
    const noPins = markers.length === 0;

    errorDiv.innerHTML = noPins
        ? "<h2>No locations with coordinates yet!</h2>"
        : "<h2>Finding you...</h2>";

    map.on('locationfound', e => {
        if(!youMarker) 
        {
            youMarker = L.marker(e.latlng, { icon: youIcon, zIndexOffset: 1000 })
                .addTo(map)
                .bindPopup("You are here");
            youAccuracy = L.circle(e.latlng, { radius: e.accuracy, color: '#2a7de1', weight: 1, fillOpacity: 0.1 })
                .addTo(map);
        }
        else 
        {
            youMarker.setLatLng(e.latlng);
            youAccuracy.setLatLng(e.latlng).setRadius(e.accuracy);
        }

        if(!centered) 
        {
            centered = true;
            map.setView(e.latlng, 15);
            if (!noPins) errorDiv.innerHTML = "";
        }
    });

    map.on('locationerror', () => {
        console.warn("Couldn't get your location");
        if (centered || fellBack) return;
        fellBack = true;
        if (!noPins) errorDiv.innerHTML = "";
        fitPins();
    });

    map.locate({ watch: true, enableHighAccuracy: true });
}

async function loadTripPage(id) 
{
    const trip = await fetchTrip(id);
    wraps.innerHTML = `
        <div id = "error" class = "error"></div>
        <header>
            <h1> ${trip.Title} </h1>
        </header>
        <p> ${trip.destination ?? ""} </p>
        <div class="card">
            <button onclick="tripPage()">Home</button>
        </div>
        <div class = "card">
            <button onclick = "loadFoodPage(${id})">Food Near Me</button>
        </div>
        <div class = "card">
            <button onclick = "activityRestMap(${id})">Activity Map</button>
        </div>
        <div class = "card">
            <button onclick = "loadWishlist(${id})">Group Wishlist</button>
        </div>
        <div class = "card" id = "days"></div>
    `;


    const dayDiv = document.getElementById("days");
    const days = await fetchDays(id);
    const activities = await fetchActivities(id);
    currentTripId = id;
    currentActivities = activities;

    if(!days || days.length == 0) 
    {
        dayDiv.innerHTML = `<p>No days for this trip yet</p>`;
    }
    else 
    {
        dayDiv.innerHTML = days.map(d => {
            const dayActivities = activities.filter(a => a.dayID === d.id);
            const activitiesHTML = dayActivities.map(a => `
                    <div class = "activity" data-id="${a.id}">
                    <div class = "headerDiv">
                    <span class = "dragHandle">⠿</span>
                        <h3>${a.activityName}</h3>
                        <p>${show(a.cost)}</p>
                        <p>${formatTimeRange(a.startTime, a.endTime)}</p>
                        <p>${show(a.notes)}</p> 
                        <button onclick = "window.location.href ='${a.location}'" class = "linkBtn">Directions</button> 
                    </div>
                    </div>
                `).join("");

            return `
                <div class = "dayDiv" data-day = "${d.id}">
                    <div class = "dayHeaderDiv">
                        <h1>${d.dayDate}</h1>
                        <button class = "editBtn" onclick="editDay(${id},${d.dayNumber})">Edit</button>
                        <button class = "expandBtn" onclick="expandDay(this)">︾</button>
                    </div>
                    <p>${d.notes || "Add a description!"}</p>
                    <div class = "activeDiv" hidden>${activitiesHTML}</div>
                </div>
            `;
        }).join("");
    }
}

async function expandDay(btn)
{
    const activeDiv = btn.closest('.dayDiv').querySelector('.activeDiv');
    activeDiv.hidden = !activeDiv.hidden;
    btn.textContent = activeDiv.hidden ? '︾' : '︽';
}


async function deleteTrip(id) 
{
    if(!confirm("Delete this Trip?")) return;

    try 
    {
        const response = await fetch(`/api/Trips/${id}`, {
            method: "DELETE"
        });
        if(!response.ok) 
        {
            throw new Error(`Delete Failed: ${response.status}`)
        }
    }
    catch(err) 
    {
        console.error("Failed to delete Trip:", err);
    }
    tripPage();
}

async function loadWishlist(id) 
{
    const trip = await fetchTrip(id);
    wraps.innerHTML = `
        <div class="wishlistPage">
            <div id="error" class="error"></div>
            <header>
                <h1>${trip.Title}</h1>
            </header>
            <div class="card">
                <button onclick="saveWishlistChanges(${id})">Save Changes</button>
            </div>
            <div class = "card">
                <button onclick="loadTripPage(${id})">Back</button>
            </div>
            <div class="card wishlistCard">
                <textarea id="wishlist">${trip.wishlist ?? ""}</textarea>
            </div>
        </div>
    `;
}

async function saveWishlistChanges(id) 
{
    const wishlist = document.getElementById("wishlist").value;
    if(!wishlist) 
    {
        document.getElementById("error").innerHTML = '<h2>Please fill in the wishlist</h2>';
        return;
    }
    try 
    {
        const response = await (fetch(`/api/Trips/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: id,
                wishlist: wishlist
            })
        }));
        const result = await response.json();
        if(!response.ok) 
        {
            throw new Error(result.error || "Wishlist Save Failed");
        }
        loadTripPage(id);
    }
    catch(err) 
    {
        console.error("Failed to save wishlist:", err);
        document.getElementById("error").innerHTML = '<h2>Failed to save Wishlist</h2>';
    }
}

async function editDay(tripId, dayNumber) 
{
    const day = await pullDay(tripId, dayNumber);
    wraps.innerHTML = `
        <div id = "error" class = "error"></div>
        <header>
            <h1> ${day.dayDate} </h1>
        </header>
        <div class="card">
            <button onclick = "createActivity(${tripId},${dayNumber})">Add Activity</button>
            <button onclick = "saveNotes(${tripId},${dayNumber})">Save Changes</button>
            <button onclick="loadTripPage(${tripId})">Back</button>
        </div>
        <div class = "card">
                <input type = "param" id = "note" value = "${day.notes ?? 'Add a description!'}">
        </div>
        <div class = "card" id = "activs"></div>
    `;
    const activities = await fetchActivities(tripId);
    const dayActivities = activities.filter(a => a.dayID === day.id);
    const activitiesHTML = dayActivities.map(a => `
                    <div class = "activity">
                    <div class = "headerDiv">
                        <h3>${a.activityName}</h3>
                        <p>${show(a.cost)}</p>
                        <p>${formatTimeRange(a.startTime, a.endTime)}</p>
                        <p>${show(a.notes)}</p> 
                        <button onclick = "window.location.href ='${a.location}'" class = "linkBtn">Directions</button> 
                        <button class = "delete" onclick = "editActivity(${tripId},${dayNumber},${a.id})">Edit Activity</button>
                    </div>
                    </div>
                `).join("");

    document.getElementById("activs").innerHTML = `${activitiesHTML}`;

}

async function editActivity(tripId, dayNumber, activityId) 
{
    const activs = await fetchActivities(tripId);
    const day = await pullDay(tripId, dayNumber);
    const a = activs.find(a => a.id === activityId && a.dayID === day?.id);
    if(!a) 
    {
        editDay(tripId, dayNumber);
        return;
    }
    wraps.innerHTML = `
        <div id = "error" class = "error"></div>
        <header>
            <h1>${a.activityName}</h1>
        </header>
        <div class = "card">
            <input type = "param" id = "title" value = "${a?.activityName}">
            <input type = "param" id = "desc" value = "${show(a?.notes)}">
            <input type = "param" id = "direction" value = "${a?.location}">
            <input type = "param" id = "cost" value = "${show(a?.cost)}">
            <input type = "time" id = "startTime" data-placeholder = " Start Time - 00:00" value = "${show(a?.startTime || "")}">
            <input type = "time" id = "endTime" data-placeholder = "End Time - 00:00" value = "${show(a?.endTime || "")}">
        </div>
        <div class = "card">
            <button onclick = "saveEditActivity(${tripId},${dayNumber},${activityId})">Save Changes</button>
        </div>
        <div class = "card">
            <button class = "delete" onclick = "deleteActivity(${tripId},${dayNumber},${activityId})">Delete</button>
        </div>
        <div class = "card">
            <button onclick = "editDay(${tripId},${dayNumber})">Back</button>
        </div> 
    `;
}

async function saveEditActivity(tripId, dayNumber, activityId) 
{
    const activTitle = document.getElementById("title").value;
    const activDesc = document.getElementById("desc").value;
    const activDir = document.getElementById("direction").value;
    const activCost = document.getElementById("cost").value;
    const activST = document.getElementById("startTime").value;
    const activET = document.getElementById("endTime").value;
    const day = await pullDay(tripId, dayNumber);
    if(!activTitle || !activDesc || !activDir) 
    {
        document.getElementById("error").innerHTML = '<h2>Please fill in all fields</h2>';
        return;
    }
    try 
    {
        const { lat, lng } = await coordsOrNull(activDir);
        const response = await (fetch(`/api/activities/${activityId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                tripId: tripId,
                dayID: day.id,
                activityName: activTitle,
                notes: activDesc,
                location: activDir,
                cost: activCost,
                startTime: activST,
                endTime: activET,
                lat: lat,
                lng: lng

            })
        }));
        const result = await response.json();
        if(!response.ok) 
        {
            throw new Error(result.error || "Activity Save Failed");
        }
        editDay(tripId,dayNumber);
    }
    catch(err)
    {
        console.error("Failed to save activity:", err);
        document.getElementById("error").innerHTML = '<h2>Failed to save Activity</h2>';
    }

}

async function deleteActivity(tripId, dayNumber, activityId) 
{
    if(!confirm("Delete this activity?")) return;

    try 
    {
        const response = await fetch(`/api/activities/${activityId}`, {
            method: "DELETE"
        });
        const result = await response.json();
        if(!response.ok) 
        {
            throw new Error(result.error || "Activity delete failed");
        }
        editDay(tripId, dayNumber);
    } 
    catch(err) 
    {
        console.error("Failed to delete activity:", err);
        document.getElementById("error").innerHTML = '<h2>Failed to delete Activity</h2>';
    }
}

async function createActivity(tripId, dayNumber) 
{
    const day = await pullDay(tripId, dayNumber);
    wraps.innerHTML = `
        <div id = "error" class = "error"></div>
        <header>
            <h1>${day.dayDate}</h1>
        </header>
        <div class = "card">
            <input type = "param" id = "title" placeholder = "title *">
            <input type = "param" id = "desc" placeholder = "desc *">
            <input type = "param" id = "direction" placeholder = "dir *">
            <input type = "param" id = "cost" placeholder = "cost">
            <input type = "time" id = "startTime" data-placeholder = "Start Time - 00:00" required>
            <input type = "time" id = "endTime" data-placeholder = "End Time - 00:00" required>
        </div>
        <div class = "card">
            <button onclick = "saveActivity(${tripId},${dayNumber})">Create Activity</button>
        </div>
        <div class="card">
            <button onclick="loadTripPage(${tripId})">Back</button>
        </div>
    `;
}

async function saveActivity(tripId, dayNumber) 
{
    const day = await pullDay(tripId, dayNumber);
    if(!day) 
    {
        document.getElementById("error").innerHTML = '<h2>Day not found</h2>';
        return;
    }
    const activTitle = document.getElementById("title").value;
    const activDesc = document.getElementById("desc").value;
    const activDir = document.getElementById("direction").value;
    const activCost = document.getElementById("cost").value;
    const activST = document.getElementById("startTime").value;
    const activET = document.getElementById("endTime").value;
    if(!activTitle || !activDesc || !activDir) 
    {
        document.getElementById("error").innerHTML = '<h2>Please fill in all fields</h2>';
        return;
    }
    try 
    {
        const { lat, lng } = await coordsOrNull(activDir);
        const response = await (fetch("/api/activities", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                tripId: tripId,
                dayID: day.id,
                activityName: activTitle,
                notes: activDesc,
                location: activDir,
                cost: activCost,
                startTime: activST,
                endTime: activET,
                lat: lat,
                lng: lng

            })
        }));
        const result = await response.json();
        if(!response.ok) 
        {
            throw new Error(result.error || "Activity Creation Failed");
        }
        editDay(tripId,dayNumber);
    }
    catch(err) 
    {
        console.error("Failed to create activity:", err);
        document.getElementById("error").innerHTML = '<h2>Failed to create Activity</h2>';
    }
}

async function createRestaurant(id) 
{
    wraps.innerHTML = `
        <div id = "error" class = "error"></div>
        <header>
            <h1>Add Resturant</h1>
        </header>
        <div class = "card">
            <input type = "param" id = "name" placeholder = "name *">
            <input type = "param" id = "desc" placeholder = "desc *">
            <input type = "param" id = "direction" placeholder = "dir *">
            <input type = "param" id = "webpage" placeholder = "wbpg">
        </div>
        <div class = "card">
            <button onclick = "saveRestaurant(${id})">Save Restaurant</button>
        </div>
        <div class="card">
            <button onclick="loadTripPage(${id})">Back</button>
        </div>
    `;
}

async function editRest(tripId, id) 
{
    const rests = await fetchRestaurants(tripId);
    const r = rests.find(r => r.id === id);
    if(!r) 
    {
        loadFoodPage(tripId);
        return;
    }
    wraps.innerHTML = `
        <div id = "error" class = "error"></div>
        <header>
            <h1>${r.restName}</h1>
        </header>
        <div class = "card">
            <input type = "param" id = "name" value = "${r.restName}">
            <input type = "param" id = "desc" value = "${r.notes}">
            <input type = "param" id = "direction" value = "${r.location}">
            <input type = "param" id = "webpage" value = "${show(r.webpage)}">
        </div>
        <div class = "card">
            <button onclick = "saveEditRest(${tripId},${id})">Save Changes</button>
        </div>
        <div class = "card">
            <button class = "delete" onclick = "deleteRest(${tripId},${id})">Delete</button>
        </div>
        <div class="card">
            <button onclick="loadFoodPage(${tripId})">Back</button>
        </div>
    `;
}

async function saveEditRest(tripId, id) 
{
    const name = document.getElementById("name").value;
    const desc = document.getElementById("desc").value;
    const dir = document.getElementById("direction").value;
    const wbpg = document.getElementById("webpage").value;
    if(!name || !desc || !dir) 
    {
        document.getElementById("error").innerHTML = '<h2>Please fill in name, description, and address</h2>';
        return;
    }
    try 
    {
        const { lat, lng } = await coordsOrNull(dir);
        const response = await (fetch(`/api/restaurants/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                restName: name,
                notes: desc,
                location: dir,
                webpage: wbpg,
                lat: lat,
                lng: lng
            })
        }));
        const result = await response.json();
        if(!response.ok) 
        {
            throw new Error(result.error || "Edit Restaurant Failed");
        }
        loadFoodPage(tripId);
    }
    catch(err) 
    {
        console.error("Failed to edit restaurant:", err);
        document.getElementById("error").innerHTML = '<h2>Failed to edit Restaurant</h2>';
    }
}

async function deleteRest(tripId, id) 
{
    if(!confirm("Delete this restaurant?")) return;

    try 
    {
        const response = await fetch(`/api/restaurants/${id}`, {
            method: "DELETE"
        });
        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.error || "Restaurant delete failed");
        }
        loadFoodPage(tripId);
    } 
    catch(err) 
    {
        console.error("Failed to delete restaurant:", err);
        document.getElementById("error").innerHTML = '<h2>Failed to delete Restaurant</h2>';
    }
}

async function coordsFromLink(link) 
{
    const r = await fetch(`/api/resolve-link?url=${encodeURIComponent(link)}`);
    const data = await r.json();
    if (!r.ok) throw new Error(data.error);
    return data;
}

// Like coordsFromLink, but never blocks saving: if no coordinates can be
// found, the item is saved without a map pin (lat/lng = null).
async function coordsOrNull(link)
{
    try
    {
        return await coordsFromLink(link);
    }
    catch(err)
    {
        console.warn("No coordinates for link, saving without pin:", err);
        return { lat: null, lng: null };
    }
}

async function saveRestaurant(id) 
{
    const name = document.getElementById("name").value;
    const desc = document.getElementById("desc").value;
    const dir = document.getElementById("direction").value;
    const wbpg = document.getElementById("webpage").value;
    if(!name || !desc || !dir) 
    {
        document.getElementById("error").innerHTML = '<h2>Please fill in name, description, and address</h2>';
        return;
    }
    try 
    {
        const { lat, lng } = await coordsOrNull(dir);
        const response = await (fetch("/api/restaurants", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                tripId: id,
                restName: name,
                notes: desc,
                location: dir,
                webpage: wbpg,
                lat,
                lng
            })
        }));
        const result = await response.json();
        if(!response.ok) 
        {
            throw new Error(result.error || "Restaurant Creation Failed");
        }
        loadFoodPage(id);
    }
    catch(err) 
    {
        console.error("Failed to create restaurant:", err);
        document.getElementById("error").innerHTML = '<h2>Failed to create Restaurant</h2>';
    }
}

function sortByCloseness(myLat, myLng, rests, unit = "mi") 
{
    const R = unit === "km" ? 6371.0088 : 3958.7613; // Earth radius
    const rad = (d) => (d * Math.PI) / 180;
    return rests
        .map((r) => {
            if(r.lat == null || r.lng == null) return { ...r, distance: null };
            const dLat = rad(r.lat - myLat);
            const dLng = rad(r.lng - myLng);
            const a =
                Math.sin(dLat / 2) ** 2 +
                Math.cos(rad(myLat)) * Math.cos(rad(r.lat)) * Math.sin(dLng / 2) ** 2;
            return { ...r, distance: 2 * R * Math.asin(Math.sqrt(a)) };
        })
        .sort((a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity)); // nearest first, no-coords last
}

function show(value)
{
    return value == null ? "" : value;
}

function formatTimeString(timeString) 
{
    if(!timeString) return "";
    let [hours, minutes] = timeString.split(':');
    hours = parseInt(hours, 10);
    const period = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${period}`;
}

function formatTimeRange(start, end) 
{
    if(!start && !end) return "";
    const s = formatTimeString(start);
    const e = formatTimeString(end);
    if(s && e) return `${s} - ${e}`;
    return s || e;
}

let currentTripId = null;
let currentActivities = [];
let drag = null;
let scrollRaf = null;
const EDGE = 90;
const MAX_SPEED = 18;

function updateDrag()
{
    if(!drag) return;
    const dx = drag.x - drag.startX;
    const dy = drag.y - drag.startY + (window.scrollY - drag.startScroll);
    drag.el.style.transform = `translate(${dx}px, ${dy}px)`;
    const zone = zoneAt(drag.x, drag.y);
    if(zone !== drag.zone) 
    {
        drag.zone?.classList.remove('over');
        zone?.classList.add('over');
        drag.zone = zone;
    }
}

function autoScroll()
{
    if(!drag) { scrollRaf = null; return; }
    let speed = 0;
    if(drag.y < EDGE) 
    {
        speed = -MAX_SPEED * Math.min(1, (EDGE - drag.y) / EDGE);
    } 
    else if (drag.y > window.innerHeight - EDGE) 
    {
        speed = MAX_SPEED * Math.min(1, (drag.y - (window.innerHeight - EDGE)) / EDGE);
    }

    if(speed) 
    {
    
        window.scrollBy(0, Math.sign(speed) * Math.max(1, Math.round(Math.abs(speed))));
        updateDrag();
    }
    scrollRaf = requestAnimationFrame(autoScroll);
}

function endDrag() 
{
    cancelAnimationFrame(scrollRaf);
    scrollRaf = null;
    document.body.classList.remove('dragActive');
}

function zoneAt(x, y) 
{
    return document.elementsFromPoint(x, y).find(n => n.classList.contains('dayDiv')) ?? null;
}
document.addEventListener('selectstart', (e) => {
    if (drag) e.preventDefault();
});

wraps.addEventListener('pointerdown', (e) => {
    const handle = e.target.closest('.dragHandle');
    if (!handle) return;
    const el = handle.closest('.activity');
    drag = {
        el,
        startX: e.clientX,
        startY: e.clientY,
        startScroll: window.scrollY,
        x: e.clientX,
        y: e.clientY,
        zone: null
    };

    handle.setPointerCapture(e.pointerId);
    el.classList.add('dragging');
    document.body.classList.add('dragActive');
    window.getSelection()?.removeAllRanges();
    scrollRaf = requestAnimationFrame(autoScroll);
});

wraps.addEventListener('pointermove', (e) => {
    if(!drag) return;
    drag.x = e.clientX;
    drag.y = e.clientY;
    updateDrag();
});

wraps.addEventListener('pointerup', async () => {
    if(!drag) return;
    const { el, zone } = drag;
    drag = null;
    endDrag();

    el.classList.remove('dragging');
    el.style.transform = '';
    zone?.classList.remove('over');
    if(!zone) return;

    const newDay = Number(zone.dataset.day);
    const oldDay = Number(el.closest('.dayDiv').dataset.day);
    if(newDay === oldDay) return;

    zone.querySelector('.activeDiv').appendChild(el);
    if(zone.querySelector('.activeDiv').hidden) expandDay(zone.querySelector('.expandBtn'));
    await moveActivity(Number(el.dataset.id), newDay);
});

wraps.addEventListener('pointercancel', () => {
    if(!drag) return;
    drag.el.classList.remove('dragging');
    drag.el.style.transform = '';
    drag.zone?.classList.remove('over');
    drag = null;
    endDrag();
});

async function moveActivity(activityId, newDay) {
    const a = currentActivities.find(x => x.id === activityId);
    try 
    {
        const response = await fetch(`/api/activities/${activityId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                tripId: currentTripId,
                dayID: newDay,
                activityName: a.activityName,
                notes: a.notes,
                location: a.location,
                cost: a.cost,
                startTime: a.startTime,
                endTime: a.endTime,
                lat: a.lat,
                lng: a.lng
            })
        });
        if (!response.ok) throw new Error(`Server returned ${response.status}`);
        a.dayID = newDay;
    } 
    catch(err) 
    {
        console.error("Failed to move activity:", err);
        loadTripPage(currentTripId);
    }
}

function autoGrow(el) 
{
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
}

let restoring = false;

function trackPage(name) 
{
    const original = window[name];
    window[name] = function (...args) {
        stopMapLocate();
        if(!restoring) 
        {
            const state = {
                page: name,
                args: args.filter(a => ["string", "number", "boolean"].includes(typeof a))
            };
            const same = history.state &&
                JSON.stringify(history.state) === JSON.stringify(state);

            // First page load or a re-render of the same page: replace, don't stack
            if(history.state === null || same) 
            {
                history.replaceState(state, "");
            } 
            else 
            {
                history.pushState(state, "");
            }
        }
        return original.apply(this, args);
    };
}

[
    "tripPage", "setParams", "loadTripPage", "loadFoodPage",
    "activityRestMap", "loadWishlist", "editDay", "editActivity",
    "createActivity", "createRestaurant", "editRest"
].forEach(trackPage);

window.addEventListener("popstate", async (e) => {
    restoring = true;
    try{
        const s = e.state;
        if (s && typeof window[s.page] === "function") {
            await window[s.page](...s.args);
        } else {
            await tripPage();
        }
    } finally {
        restoring = false;
    }
});

document.addEventListener("DOMContentLoaded", () => tripPage());
