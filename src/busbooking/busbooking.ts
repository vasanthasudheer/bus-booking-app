import { HttpClient } from '@angular/common/http';
import { Component,inject,OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-busbooking',
  imports: [FormsModule],
  templateUrl: './busbooking.html',
  styleUrl: './busbooking.css',
})
export class Busbooking implements OnInit {
  http = inject(HttpClient);
  BusbookingData = signal<any[]>([]);
  newBusObj: any = {

    userId: 0,
    userName: "",
    emailId: "",
    fullName: "",
    role: "",
    createdDate: new Date(),
    password: "",
    projectName: "",
    refreshToken: "",
    refreshTokenExpiryTime: "2025-12-18T13:41:21.512Z"
  }

  ngOnInit() {
this.getAllBusbookingData()
  } 
 getAllBusbookingData() {
  this.http.get("https://api.freeprojectapi.com/api/BusBooking/GetAllUsers")
    .subscribe((result: any) => {
      this.BusbookingData.set(result.data); // ✅ correct
    });
}


SavebusData() {
  this.http.post("https://api.freeprojectapi.com/api/BusBooking/AddNewUser",this.newBusObj).subscribe({
    next:(res:any)=>{
      alert("save data successe");
     
      this.getAllBusbookingData();
    },
  })
}
Edit(data: any) {
  this.newBusObj = { ...data }; // ✅ copy data to form
}

 UpdatebusData() {
    this.http.put("https://api.freeprojectapi.com/api/BusBooking/UpdateUser/?id="+this.newBusObj.userId,this.newBusObj).subscribe({
      next:(res:any)=>{
        alert("update successfully")
      }
    })
}
delete(id: number) {
  if (confirm("Are you sure want to delete?")) {
    this.http
      .delete(
        "https://api.freeprojectapi.com/api/BusBooking/DeleteUserByUserId/?id=" + id
      )
      .subscribe(() => {
        alert("Deleted successfully");
        this.getAllBusbookingData();
      });
  }
}

}
