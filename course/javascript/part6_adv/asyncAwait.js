function fetchUserData(){
  return new Promise((resolve, reject)=>{
    setTimeout(()=>{
      resolve({name: "Sushanth", url: "http://sushanth.com"})
    }, 3000);
  })
}

async function getUserData() {
  try{
    console.log('Fetching user data...');
    const userData = await fetchUserData();
    console.log("User data fetched succesfully");
    console.log(userData);
  }catch(error){
    console.log(`Error fetching data`, error);
  }
}

getUserData();