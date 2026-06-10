export class SearchPage {
  constructor(page) {
    this.page = page;
    this.locationDropdown = page.locator('#location');
    this.hotelsSelect = page.locator('#hotels');
    this.roomTypeSelect = page.locator('#room_type');
    this.checkInDate = page.locator('#datepick_in');
    this.checkOutDate = page.locator('#datepick_out');
    this.adultsSelect = page.locator('#adult_room');
    this.childrenSelect = page.locator('#child_room');
    this.searchButton = page.getByRole('button', { name: /search/i });
  }

  async searchHotels(location, hotel, roomType, checkIn, checkOut, adults, children) {
    await this.locationDropdown.selectOption(location);
    await this.hotelsSelect.selectOption(hotel);
    await this.roomTypeSelect.selectOption(roomType);
    await this.checkInDate.fill(checkIn);
    await this.checkOutDate.fill(checkOut);
    await this.adultsSelect.selectOption(adults);
    await this.childrenSelect.selectOption(children);
    await this.searchButton.click();
  }
}