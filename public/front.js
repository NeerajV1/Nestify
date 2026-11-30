function sendReq(id) {
    const homeId = parseInt(id, 10);

    if (isNaN(homeId)) {
        console.error("Error: Provided ID is not a valid integer.", id);
        return;
    }

    // Fixed: Remove single quotes from inside the template literal
    window.location.href = `/seeHomeDetails?id=${homeId}`;
}