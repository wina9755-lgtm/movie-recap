async function generateRecap() {
    const movie = document.getElementById("movieInput").value;
    const resultDiv = document.getElementById("result");

    resultDiv.innerHTML = "⏳ Loading...";

    const API_KEY = "AIzaSyCtsUR2LsbgJwE61z_uy0LTMb1ks3QhSpQ"; //  replace

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${AIzaSyCtsUR2LsbgJwE61z_uy0LTMb1ks3QhSpQ}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: `Write a short movie recap for "${movie}" in simple English.`
                                }
                            ]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        console.log("RESPONSE:", data);

        //  API error
        if (data.error) {
            resultDiv.innerHTML = ` ${data.error.message}`;
            return;
        }

        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!text) {
            resultDiv.innerHTML = " No result";
            return;
        }

        resultDiv.innerHTML = `<h2>${movie}</h2><p>${text}</p >`;

    } catch (error) {
        console.error(error);
        resultDiv.innerHTML = " Network Error";
    }
}