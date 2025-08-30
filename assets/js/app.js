var cl=console.log;


const snackBar=(msg,icon)=>{
    Swal.fire({
        title:msg,
        icon:icon,
        timer:3000
    })
}




const hrcall=()=>{
    setTimeout(()=>{
        let err=Math.random()>=0.5?false:true
        if(!err){
            cl("candidate is shortlisted first technical interview..!!")
            firsttechnicalinterview()
        }else{
            cl("profile does not match")
            snackBar("profile does not match",'error')
        }
    },1500)
}

const firsttechnicalinterview=()=>{
    setTimeout(()=>{
        let err=Math.random()>=0.5?false:true
        if(!err){
            cl("candidate is shortlisted second technical interview..!!")
            secondtechinterview()
        }else{
            snackBar("candidate is not good in basics",'error')
        }
    },1200)
}

const secondtechinterview=()=>{
    setTimeout(()=>{
        let err=Math.random()>=0.5?false:true
        if(!err){
            cl("candidate is shortlisted third technical interview..!!")
            managerleveltechinterview()
        }else{
            snackBar("candidate is write to struggling code",'error')
        }
    },1000)
}



const managerleveltechinterview=()=>{
    setTimeout(()=>{
        let err=Math.random()>=0.5?false:true
        if(!err){
            snackBar ("candidate is selected given profile ..!!",'success')
        }else{
            snackBar("candidate is not good explain project",'error')
        }
    },800)
}


document.getElementById("startProcess").addEventListener('click',()=>{
    hrcall(()=>{
        firsttechnicalinterview(()=>{
            secondtechinterview(()=>{
                managerleveltechinterview(()=>{
                    
                })
            })
        })
    })
})


// hrcall();
