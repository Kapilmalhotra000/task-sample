console express = req('express');
const NodeCache = require('node-cache');
const app =express();

//stdTTL is the default "time to live" (eg , 60 seconds)
const my Cache = new Node Cache({ stdTTL: 60});
app.use(express.json());

// 1. requirement: Cache product detail responses
app.get('/api/products/:id', (req,res) => {
  const productId = req.params.id;

  // 2. requirement: serve  cached data when available
  if (myCache.has(productId)){
    console.log("serving from cache");
    return res.json(myCache.get(productionId));
  }

  // simulate Database fetch
  const producData = {
    id: productId , name: ' product ${productId}',price: 100
  };
  console.log("fetching from DB/source");
  myCache.set(productId, producData); // store in cache
  res.json(producData);
});

// 3. Requirement: Invalidate cache on data change
app.put('/api/products/:id', (req,res) =>{
  const productId = req.params.id;
  //update data logic here...

  console.log("Invalidating Cache for product:",productId);
  myCache.del(productId); //remove old data from cache

  res.send({message: "product updated and cache cleared"});

});
app.listen(3000, () => console.log(server running on port 3000"));