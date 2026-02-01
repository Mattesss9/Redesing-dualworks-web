const {setGlobalOptions} = require("firebase-functions/v2");
const {onRequest} = require("firebase-functions/v2/https");
const admin = require("firebase-admin");
const cors = require("cors")({origin: true});

admin.initializeApp();
setGlobalOptions({region: "europe-west1"});

exports.submitForm = onRequest((request, response) => {
  cors(request, response, () => {
    if (request.method !== "POST") {
      return response.status(405).send("Method Not Allowed");
    }

    const {name, email, phone, message} = request.body;

    if (!name || !email || !message) {
      return response
          .status(400)
          .send("Missing required fields: name, email, message.");
    }

    return admin
        .firestore()
        .collection("submissions")
        .add({
          to: ["info@dualworks.cz"],
          replyTo: email,
          message: {
            subject: `Nová poptávka z webu od ${name}`,
            html: [
              "<p>Dobrý den,</p>",
              "<p>obdrželi jste novou zprávu z kontaktního formuláře.</p>",
              "<hr>",
              `<p><strong>Jméno:</strong> ${name}</p>`,
              [
                "<p><strong>Email:</strong> ",
                `<a href='mailto:${email}'>${email}</a>`,
                "</p>",
              ].join(""),
              `<p><strong>Telefon:</strong> ${phone || "Nevyplněno"}</p>`,
              "<p><strong>Zpráva:</strong></p>",
              `<p>${message}</p>`,
              "<hr>",
            ].join(""),
          },
        })
        .then(() => {
          return response.status(200).send({
            message: "Formulář úspěšně odeslán.",
          });
        })
        .catch((error) => {
          console.error("Chyba při zápisu do Firestore:", error);
          return response.status(500).send({error: "Něco se pokazilo."});
        });
  });
});
