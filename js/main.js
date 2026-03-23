/*
    Name: K'Yanna Washington
    Purpose:
    This file stores singer data in a JSON-style object and dynamically
    adds it to a Bootstrap table when the page loads.
*/

// Array of objects (JSON-style data) representing favorite singers
const singers = [
    {
        name: "Brandy", // Singer's name
        bestSong: "Angel In Disguise, When You Touch Me", // Popular song
        hometown: "McComb, Mississippi", // Where they are from
        birthDate: "February 11, 1979" // Date of birth
    },
    {
        name: "Beyonce",
        bestSong: "Crazy In Love, All Night",
        hometown: "Houston, Texas",
        birthDate: "September 4, 1981"
    },
    {
        name: "Kendrick Lamar",
        bestSong: "Swimming Pools, Money Trees",
        hometown: "Los Angeles, California",
        birthDate: "June 17, 1987"
    },
    {
        name: "Elmiene",
        bestSong: "Crystal Tears, I Want In",
        hometown: "Frankfurt, Germany",
        birthDate: "July 1, 2000"
    }
];

// Waits until the HTML page is fully loaded before running the script
document.addEventListener("DOMContentLoaded", function () {

    // Selects the table body where rows will be added
    const tableBody = document.getElementById("singerTableBody");

    // Loops through each singer object in the array
    singers.forEach(function (singer) {

        // Creates a new table row element
        const row = document.createElement("tr");

        // Inserts table data cells with singer information
        row.innerHTML = `
            <td>${singer.name}</td> <!-- Singer name -->
            <td>${singer.bestSong}</td> <!-- Best song -->
            <td>${singer.hometown}</td> <!-- Hometown -->
            <td>${singer.birthDate}</td> <!-- Date of birth -->
        `;

        // Adds the completed row to the table body
        tableBody.appendChild(row);
    });
});