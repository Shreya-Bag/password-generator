import React , {useState , useEffect, useCallback} from "react"
import ReactDOM from 'react-dom/client'

function PasswordGenerator(){

    const [Password,setPassword] = useState("");
    const [Length,setLength] = useState(10);

    const [numberchanged,setnumberchanged] = useState(false);
    const [charchanged,setcharchanged] = useState(false);

    const  generatePassword = useCallback(()=>{
        let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

        if(numberchanged){
            str+="1234567890";
        }

        if(charchanged){
            str+="!@#$%^*(){}[]~`?/+-"
        }

        let pass="";

        for(let i=0;i<Length;i++){
            pass+=str[Math.floor(Math.random()*str.length)];
        }
        setPassword(pass);
    },[Length,charchanged,numberchanged])

    useEffect(()=>{
        generatePassword();
    },[Length,numberchanged,charchanged])

    return(
        <>
        <h1>{Password}</h1>
        <div className="second">
            <div>
                <input type="range" min={5} max={50} value={Length} onChange={(e)=>setLength(e.target.value)}/>
                <label >Length is : {Length}</label>
            </div>
            
            <div>
                <input type="checkbox" defaultChecked={numberchanged} onChange={()=>setnumberchanged(!numberchanged)}/>
                <label >Number</label>
            </div>
            
            <div>
                <input type="checkbox" defaultChecked={charchanged} onChange={()=>setcharchanged(!charchanged)}/>
                <label >Special Charecter</label>
            </div>
            
        </div>
        </>
    )
    
}

ReactDOM.createRoot(document.getElementById("root")).render(<PasswordGenerator/>);