// Membuat koleksi 'feeds'
db.createCollection("feeds");

// Memasukkan 1000 data dummy ke dalam 'feeds'
var data_sosmed = [];
for (var i = 1; i <= 1000; i++) {
  data_sosmed.push({
    "username": "user_sosmed_" + i,
    "postingan": "Konten sosial media ke-" + i,
    "likes": NumberInt(Math.floor(Math.random() * 1000)), 
    "timestamp": new Date()
  });
}
db.feeds.insertMany(data_sosmed);