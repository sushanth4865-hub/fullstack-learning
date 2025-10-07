function fetchData(){
  return new Promise((resolve, reject)=>{
    setTimeout(()=>{
      let success = true;
      if(success){
        resolve("Data fetched successfully")// we can send object, string, arrays, variables
      }
      else{
        reject("Error fetching the data");
      }
    }, 3000);
  });
}

fetchData()
  .then((data)=> console.log(data))
  .catch((error)=> console.log(error))