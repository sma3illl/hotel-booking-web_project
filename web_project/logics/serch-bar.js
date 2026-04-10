//made by AI , i didn't how to do it manualy

// This function runs as soon as the page loads
document.addEventListener('DOMContentLoaded', () => {
    
    const wilayaSelect = document.getElementById('wilayaSelect');
    const guestSelect = document.getElementById('guestSelect');
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');
    const searchBtn = document.getElementById('searchBtn');
    const cards = document.querySelectorAll('.card');
    const countDisplay = document.querySelector('.result-title span'); // Finds the 6 in your title

    // 1. Fill 58 Wilayas
    const algeriaWilayas = [
        "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna", 
        "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira", 
        "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou", 
        "16 - Algiers", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda", 
        "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine", 
        "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla", 
        "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arréridj", "35 - Boumerdès", 
        "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela", 
        "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma", 
        "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - El M'Ghair", "50 - El Meniaa", 
        "51 - Ouled Djellal", "52 - Bordj Baji Mokhtar", "53 - Béni Abbès", "54 - Timimoun", 
        "55 - Touggourt", "56 - Djanet", "57 - In Salah", "58 - In Guezzam"
    ];

    algeriaWilayas.forEach(wilaya => {
        let name = wilaya.split(' - ')[1];
        let option = new Option(wilaya, name);
        wilayaSelect.add(option);
    });

    // 2. Fill 1-8 Guests
    for(let i=1; i<=8; i++) {
        guestSelect.add(new Option(`${i} guests`, i));
    }

    // 3. Date Logic (Disable past)
    const today = new Date().toISOString().split('T')[0];
    checkInInput.min = today;
    checkOutInput.min = today;

    // 4. Search Button Function
    searchBtn.addEventListener('click', () => {
        const selectedWilaya = wilayaSelect.value.toLowerCase();
        let foundCount = 0;

        cards.forEach(card => {
            // This looks for the text in your <p class="location">
            const locationText = card.querySelector('.location').textContent.toLowerCase();

            if (selectedWilaya === "all" || locationText.includes(selectedWilaya)) {
                card.style.display = "block";
                foundCount++;
            } else {
                card.style.display = "none";
            }
        });

        // Update the "6 properties found" text
        if(countDisplay) countDisplay.innerText = foundCount;
        
        console.log("Search finished. Found: " + foundCount);
    });
});