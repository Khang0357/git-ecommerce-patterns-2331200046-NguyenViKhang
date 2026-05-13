import { InventoryService } from '../../services/InventoryService.js';
import { PaymentService } from '../../services/PaymentService.js';
import { ShippingService } from '../../services/ShippingService.js';

class CheckoutFacade {
    constructor() {
        this.inventoryService = new InventoryService();
        this.paymentService = new PaymentService();
        this.shippingService = new ShippingService();
    }

    placeOrder(orderDetails) {
        // TODO: Implement the Facade method.
        console.log("--- Bắt đầu quy trình Checkout ---");
        // This method should orchestrate the calls to the subsystem services
        // in the correct order to simplify the checkout process.
        // 1. Check if all products are in stock using `inventoryService.checkStock()`.
       const isStockAvailable = this.inventoryService.checkStock(orderDetails.productIds);
        if (!isStockAvailable) {
            console.log("Checkout thất bại: Sản phẩm đã hết hàng trong kho.");
            return;
        }
        // 2. If they are, process the payment using `paymentService.processPayment()`.
        const isPaymentSuccessful = this.paymentService.processPayment(orderDetails);
        if (!isPaymentSuccessful) {
            console.log("Checkout thất bại: Lỗi xử lý thanh toán.");
            return;
        }
        // 3. If payment is successful, arrange shipping using `shippingService.arrangeShipping()`.
        const isShippingArranged = this.shippingService.arrangeShipping(orderDetails.shippingInfo);
        if (isShippingArranged === false) { 
            console.log("Checkout thất bại: Không thể sắp xếp giao hàng.");
            return;
        }
        
        // 4. Log the result of each step. If a step fails, log it and stop.
        console.log("Checkout thành công: Đơn hàng của bạn đã được đặt!");

        
    }
}

export { CheckoutFacade };
