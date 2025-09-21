   import axios from 'axios'
   export const doApi = async () => {
    if(!window.localStorage["vipInfo"]){

        try {
            const url = "https://expressrichpepole.onrender.com/";
            const resp = await axios.get(url);
            console.log(resp.data);
            window.localStorage["vipInfo"]=JSON.stringify(resp.data)
            return(resp.data);
        } catch (err) {
            console.log(err);
            alert("Error fetching data");
        }
    }else{
        return JSON.parse(window.localStorage["vipInfo"])
    }
    }