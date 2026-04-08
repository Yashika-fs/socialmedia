async function createPost() {
    const content = document.getElementById("postInput").value;
    const imageFile = document.getElementById("imageInput").files[0];

    let imageUrl = "";

    // Convert image to base64 (simple upload)
    if (imageFile) {
        const reader = new FileReader();
        reader.readAsDataURL(imageFile);

        reader.onload = async () => {
            imageUrl = reader.result;

            await fetch(API, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    userId: currentUser,
                    content,
                    image: imageUrl
                })
            });

            showNotification("Post shared 📸");
            loadPosts();
        };
    } else {
        await fetch(API, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                userId: currentUser,
                content
            })
        });

        showNotification("Post shared 🚀");
        loadPosts();
    }

    document.getElementById("postInput").value = "";
}