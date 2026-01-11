use db_sosialmedia

// Buat koleksi dengan validator agar data valid
db.createCollection("feeds", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["username", "postingan", "likes", "timestamp"],
      properties: {
        username: { bsonType: "string" },
        postingan: { bsonType: "string" },
        likes: { bsonType: "int", minimum: 0 },
        timestamp: { bsonType: "date" }
      }
    }
  }
});

// Loop untuk 1000 data dummy
var data_sosmed = [];
for (var i = 1; i <= 1000; i++) {
  data_sosmed.push({
    "username": "user_sosmed_" + i,
    "postingan": "Ini adalah konten postingan ke-" + i + " bertema Sosial Media.",
    "likes": NumberInt(Math.floor(Math.random() * 1000)), // Wajib NumberInt agar valid
    "komentar": [
      { "user": "reviewer", "teks": "Konten yang menarik!" }
    ],
    "timestamp": new Date()
  });
}

db.feeds.insertMany(data_sosmed);
print("Berhasil menyimpan 1000 data di port baru!");