function updateTime(){
    const months = ["January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"];
    const days=['Monday','Tuesday','Wednesday','Thrusday','Friday','Saturday','Sunday'];
    const now = new Date();
    const day=now.getDate();
    const dayofweek=days[now.getDay()-1];
    const year=now.getFullYear();
    const month=months[now.getMonth()];
    let hour=now.getHours();
    const meridian= (hour>=12)? 'PM':'AM';
    hour=hour%12 || 12;
    hour=hour.toString().padStart(2,0);
    const minute=now.getMinutes().toString().padStart(2,0);
    const second=now.getSeconds().toString().padStart(2,0);
    const timestamp=`${hour}:${minute}:${second}  ${meridian}`;
    const daystamp=`${day}-${month}-${year}`;
    document.getElementById('Time').textContent=timestamp;
    document.getElementById('Date').innerHTML=`${daystamp}<br>${dayofweek}`;
}
updateTime();
setInterval(updateTime,1000)