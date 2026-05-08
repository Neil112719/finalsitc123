import { Route, Routes } from "react-router-dom";
import DirectoryPage from "./pages/DirectoryPage";
import KioskOrderPage from "./pages/KioskOrderPage";
import QueueNumberPage from "./pages/QueueNumberPage";
import ReservationPage from "./pages/ReservationPage";
import LibraryBorrowPage from "./pages/LibraryBorrowPage";
import LostFoundPage from "./pages/LostFoundPage";
import ClassAttendancePage from "./pages/ClassAttendancePage";
import VotingPollPage from "./pages/VotingPollPage";
import HelpDeskPage from "./pages/HelpDeskPage";
import LaundryServicePage from "./pages/LaundryServicePage";
import ParkingSlotPage from "./pages/ParkingSlotPage";
import EventRegistrationPage from "./pages/EventRegistrationPage";
import CanteenPreOrderPage from "./pages/CanteenPreOrderPage";
import RoomBorrowingPage from "./pages/RoomBorrowingPage";
import EquipmentBorrowingPage from "./pages/EquipmentBorrowingPage";
import DeliveryTrackerPage from "./pages/DeliveryTrackerPage";
import SuggestionBoxPage from "./pages/SuggestionBoxPage";
import AuctionBiddingPage from "./pages/AuctionBiddingPage";
import RepairServicePage from "./pages/RepairServicePage";
import PantryInventoryPage from "./pages/PantryInventoryPage";
import CafeMusicPage from "./pages/CafeMusicPage";
function App() {
  return (
    <Routes>
      <Route path="/" element={<DirectoryPage />} />
      <Route path="/projects/order-kiosk/*" element={<KioskOrderPage />} />
      <Route path="/projects/queue-number-system/*"element={<QueueNumberPage />}/>
      <Route path="/projects/reservation-system/*" element={<ReservationPage />} />
      <Route path="/projects/library-borrow-system/*" element={<LibraryBorrowPage />} />
      <Route path="/projects/lost-and-found-board/*" element={<LostFoundPage />} />
      <Route path="/projects/class-attendance-checker/*" element={<ClassAttendancePage />} />
      <Route path="/projects/voting-poll-system/*" element={<VotingPollPage />} />
      <Route path="/projects/help-desk-ticketing-system/*" element={<HelpDeskPage />} />
      <Route path="/projects/laundry-service-tracker/*" element={<LaundryServicePage />} />
      <Route path="/projects/parking-slot-monitor/*" element={<ParkingSlotPage />} />
      <Route path="/projects/event-registration-app/*" element={<EventRegistrationPage />} />
      <Route path="/projects/canteen-pre-order-app/*" element={<CanteenPreOrderPage />} />
      <Route path="/projects/room-borrowing-system/*" element={<RoomBorrowingPage />} />
      <Route path="/projects/equipment-borrowing-app/*" element={<EquipmentBorrowingPage />} />
      <Route path="/projects/simple-delivery-tracker/*" element={<DeliveryTrackerPage />} />
      <Route path="/projects/anonymous-suggestion-box/*" element={<SuggestionBoxPage />} />
      <Route path="/projects/mini-auction-bidding-app/*" element={<AuctionBiddingPage />} />
      <Route path="/projects/repair-service-tracker/*" element={<RepairServicePage />} />
      <Route path="/projects/community-pantry-inventory/*" element={<PantryInventoryPage />} />
      <Route path="/projects/cafe-music-request-app/*" element={<CafeMusicPage />} />
    </Routes>
  );
}

export default App;