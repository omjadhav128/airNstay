import { Component, OnInit } from '@angular/core';
import { TemopraryStoreService } from '../temoprary-store.service';
import { HotelService } from '../hotel.service';
import HotelDetails from '../hotel-details';
import { ActivatedRoute, Router } from '@angular/router';
import flightBookingDetails from '../flightBooking';
import PackageBookingDetails from '../packagebookingDetails';

@Component({
  selector: 'app-payment-success',
  standalone: false,
  templateUrl: './payment-success.component.html',
  styleUrl: './payment-success.component.css'
})
export class PaymentSuccessComponent implements OnInit {
  userId: string = '';
  hotelDetails: HotelDetails[] = [];
  selectedHotel!: HotelDetails | undefined;
  flightDetails!: flightBookingDetails | undefined;
  selectedFlight!: flightBookingDetails | undefined;
  paymentSummary: any | undefined;
  packageDetails!: PackageBookingDetails[];
  selectedPackage!: PackageBookingDetails | undefined;
  bookingId: string = '';
  paymentId: string = '';

  constructor(
    private temporaryStoreObj: TemopraryStoreService,
    private route: ActivatedRoute,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.userId = localStorage.getItem('userID') || '';

    this.route.queryParamMap.subscribe(params => {

      this.bookingId = params.get('bookingId') || '';
      this.paymentId = params.get('paymentId') || '';
      const hotelId = params.get('hotelId');
      const flightId = params.get('flightId');
      const packageId = params.get('packageId');

      if (hotelId) {
       this.sendHotelPaymentData();
      }

      if (flightId) {
        this.sendFlightPaymentData();
      }

      if (packageId) {
        this.sendPackagePaymentData();
      }
    });
  }

  sendHotelPaymentData() {

    const totalAmount = (this.temporaryStoreObj as any).getHotelTotalAmount?.() ?? 0;
    
    const paymentData = {
      paymentId: this.paymentId,
      status: 'confirmed',
      bookingId: this.bookingId,
      userId: this.userId,
      price: totalAmount,
      type: 'hotel'
    };

    this.paymentSummary = paymentData;

  }

  sendFlightPaymentData() {

    const totalAmount = this.temporaryStoreObj.getFlightTotalAmount();

    const flightData= {
      bookingId: this.bookingId,
      paymentId: this.paymentId,
      price: totalAmount,
      status: 'confirmed',
      type: 'flight'
    };

    this.paymentSummary = flightData;

  }

  sendPackagePaymentData() {

    const totalAmount = this.temporaryStoreObj.getPackageTotalAmount();

    const packageData= {
      bookingId: this.bookingId,
      paymentId: this.paymentId,
      price: totalAmount,
      status: 'confirmed',
      type: 'package'
    };

    this.paymentSummary = packageData;

  }


  goToHomepage(): void {
  if (this.selectedFlight) {
    this.router.navigate(['/flights']);
  } else if (this.selectedHotel) {
    this.router.navigate(['/hotel']);
  } else if (this.selectedPackage) {
    this.router.navigate(['/packages']);
  } else {
    this.router.navigate(['/hotel']); 
  }
}

  handleViewBooking(): void {
    this.router.navigate(['/userProfile']);
  }
}
