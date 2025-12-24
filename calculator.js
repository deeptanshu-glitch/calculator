        //setting a clock in the webpage
        function settime(){

            let now = new Date()

            let hours =  now.getHours()
            let minutes = now.getMinutes()
            let seconds = now.getSeconds()
            
            let ampm = hours >= 12 ? "PM":'AM';


            if(hours > 12 ){
                hours -= 12
            }else if(hours == 0 && minutes == 0 && seconds == 0){
                hours = 12
            }

            if(minutes < 10 ) minutes = "0"+minutes
            if(seconds < 10 ) seconds = "0"+ seconds

            document.getElementById("timeslot").innerHTML = hours + ' : ' + minutes + ' : ' + seconds +' '+ ampm
        }

        setInterval(settime,1000)

        //setting up of theme
        let vibrant = document.getElementById("vibrant")
        let Dark = document.getElementById("Dark")
        let Aesthetic = document.getElementById("Aesthetic")
        let Reset = document.getElementById("reset")

        vibrant.addEventListener("click",function(){
            document.body.style.backgroundImage = "url('vibrant background.jpeg')"
            document.body.style.backgroundSize = '100% 100px'
        })

        Dark.addEventListener("click",function(){
            document.body.style.backgroundImage = "url('dark theme.jpeg')"
            document.body.style.backgroundSize = 'cover'
        })

        Aesthetic.addEventListener("click",function(){
            document.body.style.backgroundImage = "url('aesthetic background.jpeg')"
            document.body.style.backgroundSize = ''
        })

        Reset.addEventListener("click",function(){
            document.body.style.background = "linear-gradient(45deg,yellow,orange,red)"
        })

        //setting for calculator

          
        function appendValue(val) {
          document.getElementById("display").value += val;
        }
    
        function clearResult() {
          document.getElementById("display").value = "";
        }
    
        function calculate() {
          try {
            document.getElementById("display").value = 
              eval(document.getElementById("display").value);
          } catch (e) {
            document.getElementById("display").value = "Error";
          }
        }

        //eval is an inbuild javascript function..
