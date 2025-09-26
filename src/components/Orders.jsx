const Orders = ({ orders, currentUser, currentUserName, onUpdateOrderStatus }) => {
  // Agar xaridor bo‘lsa, faqat uning buyurtmalari chiqadi
  const userOrders = currentUser === "xaridor"
    ? orders.filter(order => order.xaridor === currentUserName)
    : orders;

  return (
    <div>
      <h2>📋 Buyurtmalar</h2>

      {userOrders.length === 0 ? (
        <div className="alert alert-info">📋 Hozircha buyurtmalar yo‘q</div>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Xaridor</th>
              <th>Mahsulotlar</th>
              <th>Summa</th>
              <th>Holat</th>
              <th>Sana</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {userOrders.map(order => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.xaridor}</td>
                <td>{order.mahsulotlar}</td>
                <td>{order.summa.toLocaleString()} so‘m</td>
                <td>{order.status}</td>
                <td>{new Date(order.sana).toLocaleDateString()}</td>
                <td>
                  {currentUser !== "xaridor" && (
                    <>
                      {order.status === "yangi" && (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => onUpdateOrderStatus(order.id, "tolanmoqda")}
                        >
                          ✅ Tasdiqlash
                        </button>
                      )}
                      {order.status === "tolanmoqda" && (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => onUpdateOrderStatus(order.id, "yetkazildi")}
                        >
                          🚚 Yetkazildi
                        </button>
                      )}
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Orders;
