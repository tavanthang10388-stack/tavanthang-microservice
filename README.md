# Hệ thống Quản lý Quán Cà Phê / Trà Sữa (Microservices)

## 1. Thông tin sinh viên & Đề tài
- **Họ và tên:** Tạ Văn Thắng
- **MSSV:** 21124110256 (STT: 19)
- **Đề tài:** Quản lý quán cà phê / trà sữa (`Cafe Management Microservices`)
- **Repository:** https://github.com/tavanthang10388-stack/tavanthang-microservice

## 2. Danh sách Microservices, Port & Database
| STT | Tên Service | Port | Database (MySQL) | Chức năng chính |
|---:|---|---:|---|---|
| 1 | `Menu-Service` | `8081` | `menu_db` | Quản lý danh mục (`categories`), thực đơn món nước (`menu_items`), trạng thái phục vụ |
| 2 | `Order-Service` | `8082` | `order_db` | Quản lý bàn (`tables`), đơn gọi món (`orders`, `order_items`), gọi `Menu-Service` (`RestClient`), gửi sự kiện `order.created` & nhận `payment.completed` (`RabbitMQ`) |
| 3 | `Inventory-Service` | `8083` | `inventory_db` | Quản lý kho nguyên liệu (`ingredients`), lịch sử xuất kho (`stock_transactions`), lắng nghe `inventory.order.queue` trừ kho tự động (có Idempotency + `@Scheduled` cảnh báo sắp hết) |
| 4 | `Payment-Service` | `8084` | `payment_db` | Quản lý thanh toán (`payments`), gọi `Order-Service` (`RestClient`) kiểm tra đơn & số tiền, gửi sự kiện `payment.completed` (`RabbitMQ`) |
| 5 | `Frontend ReactJS` | `5173` | — | Giao diện Client (Trang chủ, Đặt món, Theo dõi đơn, Thanh toán) & Admin (Dashboard, CRUD Danh mục, Thực đơn, Bàn, Đơn hàng, Kho nguyên liệu, Thanh toán, Mock Auth) |

## 3. Công nghệ sử dụng
- **Backend:** Java 21, Spring Boot 4.2.0, Spring Web MVC, Spring Data JPA, Jakarta Validation, Spring AMQP (`RabbitMQ`), `RestClient`, SLF4J/Logback, `@Scheduled`.
- **Database & Message Broker:** MySQL 8 (`Database-per-Service`), RabbitMQ 4.4 (Management UI `15672`).
- **Frontend:** React 18, Vite 6, React Router v7, Axios.

## 4. Các chức năng & Quy trình nghiệp vụ đã hoàn thành
1. **Quy trình 1 – Đặt món (`RestClient` + `RabbitMQ`):**
   - `Frontend` → `Order-Service` (`POST /api/orders`) → gọi đồng bộ `Menu-Service` (`RestClient`) kiểm tra món & lấy giá → lưu đơn & chuyển bàn sang `OCCUPIED` → gửi bất đồng bộ `OrderPlacedEvent` (`cafe.order.exchange` → `inventory.order.queue`) → `Inventory-Service` trừ tồn kho và ghi `stock_transactions`.
2. **Quy trình 2 – Thanh toán (`RestClient` + `RabbitMQ`):**
   - `Frontend` → `Payment-Service` (`POST /api/payments`) → gọi đồng bộ `Order-Service` (`RestClient`) kiểm tra trạng thái đơn & lấy tổng tiền → lưu hóa đơn `PAID` → gửi bất đồng bộ `PaymentCompletedEvent` (`cafe.payment.exchange` → `order.payment.queue`) → `Order-Service` cập nhật đơn sang `COMPLETED` và giải phóng bàn về `AVAILABLE`.
3. **CRUD & Tiện ích:** Đầy đủ CRUD + Tìm kiếm/Lọc + DTO/Validation + Exception Handling + Logging + Idempotency + `@Scheduled` + Mock Authentication (`src/services/authService.js`).

## 5. Hướng dẫn chạy nhanh
```powershell
# 1. Bật MySQL (3306) và RabbitMQ (5672 / 15672)
# 2. Chạy lần lượt 4 Backend & 1 Frontend:
cd backend\Menu-Service; .\mvnw.cmd spring-boot:run
cd backend\order-service; .\mvnw.cmd spring-boot:run
cd backend\inventory-service; .\mvnw.cmd spring-boot:run
cd backend\payment-service; .\mvnw.cmd spring-boot:run
cd frontend; npm run dev
```
Truy cập: **http://localhost:5173** (Client) | **http://localhost:5173/admin** (Admin) | **http://localhost:15672** (RabbitMQ `guest/guest`).
