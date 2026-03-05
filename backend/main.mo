import Map "mo:core/Map";
import Array "mo:core/Array";
import List "mo:core/List";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Float "mo:core/Float";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Set "mo:core/Set";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Iter "mo:core/Iter";

actor {
  type ProductId = Nat;

  // Product and Commerce Data Structures

  public type Product = {
    id : ProductId;
    name : Text;
    category : Text;
    description : Text;
    price : Float;
    sizes : [Text];
    images : [Text];
    discount : ?Float;
  };

  public type CartItem = {
    productId : ProductId;
    quantity : Nat;
    size : Text;
  };

  public type UserCart = [CartItem];

  public type WishlistItem = {
    productId : ProductId;
    addedAt : Time.Time;
  };

  public type UserWishlist = [WishlistItem];

  public type Review = {
    productId : ProductId;
    rating : Nat;
    comment : Text;
    user : Principal;
    createdAt : Time.Time;
  };

  public type UserOrder = {
    products : [CartItem];
    total : Float;
    createdAt : Time.Time;
    paymentStatus : Text;
  };

  public type UserProfile = {
    name : Text;
    email : ?Text;
  };

  // Actor State

  let products = Map.empty<ProductId, Product>();
  let carts = Map.empty<Principal, UserCart>();
  let wishlists = Map.empty<Principal, UserWishlist>();
  let reviews = Map.empty<ProductId, List.List<Review>>();
  let orders = Map.empty<Principal, List.List<UserOrder>>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var nextProductId : ProductId = 1;

  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Initialize sample products
  private func initSampleProducts() {
    products.add(
      1,
      {
        id = 1;
        name = "Classic White Shirt";
        category = "Shirt";
        description = "A timeless classic that never goes out of style.";
        price = 49.99;
        sizes = ["S", "M", "L", "XL"];
        images = [
          "https://images.unsplash.com/photo-3",
          "https://images.unsplash.com/photo-4",
        ];
        discount = null;
      },
    );
    products.add(
      2,
      {
        id = 2;
        name = "Blue Denim Jeans";
        category = "Jeans";
        description = "Comfortable and stylish jeans for any occasion.";
        price = 59.99;
        sizes = ["30", "32", "34", "36"];
        images = [
          "https://images.unsplash.com/photo-5",
          "https://images.unsplash.com/photo-6",
        ];
        discount = ?10.0;
      },
    );
    products.add(
      3,
      {
        id = 3;
        name = "Cotton T-Shirt";
        category = "T-Shirt";
        description = "Soft and comfortable cotton t-shirt for everyday wear.";
        price = 29.99;
        sizes = ["S", "M", "L", "XL", "XXL"];
        images = [
          "https://images.unsplash.com/photo-7",
          "https://images.unsplash.com/photo-8",
        ];
        discount = ?5.0;
      },
    );
    products.add(
      4,
      {
        id = 4;
        name = "Leather Jacket";
        category = "Jacket";
        description = "Premium leather jacket for a stylish look.";
        price = 199.99;
        sizes = ["M", "L", "XL"];
        images = [
          "https://images.unsplash.com/photo-9",
          "https://images.unsplash.com/photo-10",
        ];
        discount = null;
      },
    );
    nextProductId := 5;
  };

  initSampleProducts();

  // Helper functions

  module FloatUtils {
    public func toText(number : Float) : Text {
      let intPart = number.toInt();
      let floored = intPart.toFloat();
      let isWholeNumber = floored == number;

      if (isWholeNumber) {
        intPart.toText() # ".0";
      } else {
        let rounded = (number * 100.0).toInt().toFloat() / 100.0;
        rounded.toText();
      };
    };
  };

  // Compare functions for sorting by timestamp
  module Review {
    public func compareByCreatedAt(a : Review, b : Review) : Order.Order {
      if (a.createdAt < b.createdAt) { #less } else if (a.createdAt > b.createdAt) {
        #greater;
      } else { #equal };
    };
  };

  module WishlistItem {
    public func compareByAddedAt(a : WishlistItem, b : WishlistItem) : Order.Order {
      if (a.addedAt < b.addedAt) { #less } else if (a.addedAt > b.addedAt) {
        #greater;
      } else { #equal };
    };
  };

  // User Profile Management

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Product Management (Public Read)

  public query ({ caller }) func getProduct(productId : ProductId) : async Product {
    switch (products.get(productId)) {
      case (?product) { product };
      case (null) { Runtime.trap("Product not found") };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func searchProductsByCategory(category : Text) : async [Product] {
    let searchLower = category.toLower();
    products.filter(
      func(_, product) {
        product.category.toLower().contains(#text searchLower);
      }
    ).values().toArray();
  };

  // Product Management (Admin Only)

  public shared ({ caller }) func addProduct(product : Product) : async ProductId {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };

    let productId = nextProductId;
    let newProduct = {
      id = productId;
      name = product.name;
      category = product.category;
      description = product.description;
      price = product.price;
      sizes = product.sizes;
      images = product.images;
      discount = product.discount;
    };
    products.add(productId, newProduct);
    nextProductId += 1;
    productId;
  };

  public shared ({ caller }) func updateProduct(productId : ProductId, product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };

    switch (products.get(productId)) {
      case (?_) {
        let updatedProduct = {
          id = productId;
          name = product.name;
          category = product.category;
          description = product.description;
          price = product.price;
          sizes = product.sizes;
          images = product.images;
          discount = product.discount;
        };
        products.add(productId, updatedProduct);
      };
      case (null) { Runtime.trap("Product not found") };
    };
  };

  public shared ({ caller }) func deleteProduct(productId : ProductId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };

    // Only throw error if product does not exist before removal
    if (not products.containsKey(productId)) {
      Runtime.trap("Product not found");
    };

    ignore products.remove(productId);
  };

  // Cart Management (User Only)

  public shared ({ caller }) func addToCart(productId : ProductId, quantity : Nat, size : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add to cart");
    };

    if (quantity == 0) { Runtime.trap("Quantity must be greater than zero") };

    switch (products.get(productId)) {
      case (?_) {};
      case (null) { Runtime.trap("Product not found") };
    };

    let cart = switch (carts.get(caller)) {
      case (?existingCart) { existingCart };
      case (null) { [] };
    };

    let updatedCart = cart.concat([{
      productId;
      quantity;
      size;
    }]);

    carts.add(caller, updatedCart);
  };

  public query ({ caller }) func getCart() : async UserCart {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access cart");
    };

    switch (carts.get(caller)) {
      case (?cart) { cart };
      case (null) { [] };
    };
  };

  public shared ({ caller }) func updateCartItem(productId : ProductId, quantity : Nat, size : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update cart");
    };

    let cart = switch (carts.get(caller)) {
      case (?existingCart) { existingCart };
      case (null) { Runtime.trap("Cart is empty") };
    };

    if (quantity == 0) {
      let updatedCart = cart.filter(func(item) { item.productId != productId or item.size != size });
      carts.add(caller, updatedCart);
    } else {
      let updatedCart = cart.map(
        func(item) {
          if (item.productId == productId and item.size == size) {
            { productId = item.productId; quantity; size = item.size };
          } else {
            item;
          };
        }
      );
      carts.add(caller, updatedCart);
    };
  };

  public shared ({ caller }) func removeFromCart(productId : ProductId, size : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can remove from cart");
    };

    let cart = switch (carts.get(caller)) {
      case (?existingCart) { existingCart };
      case (null) { Runtime.trap("Cart is empty") };
    };

    let updatedCart = cart.filter(func(item) { item.productId != productId or item.size != size });
    carts.add(caller, updatedCart);
  };

  public shared ({ caller }) func clearCart() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can clear cart");
    };

    carts.remove(caller);
  };

  // Wishlist Management (User Only)

  public shared ({ caller }) func addToWishlist(productId : ProductId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add to wishlist");
    };

    switch (products.get(productId)) {
      case (?_) {};
      case (null) { Runtime.trap("Product not found") };
    };

    let wishlist = switch (wishlists.get(caller)) {
      case (?existingWishlist) { existingWishlist };
      case (null) { [] };
    };

    let alreadyExists = wishlist.find(func(item) { item.productId == productId });
    switch (alreadyExists) {
      case (?_) {
        // Already in wishlist, do nothing
      };
      case (null) {
        let newItem = {
          productId;
          addedAt = Time.now();
        };
        let updatedWishlist = [newItem].concat(wishlist);
        wishlists.add(caller, updatedWishlist);
      };
    };
  };

  public shared ({ caller }) func removeFromWishlist(productId : ProductId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can remove from wishlist");
    };

    let wishlist = switch (wishlists.get(caller)) {
      case (?existingWishlist) { existingWishlist };
      case (null) { Runtime.trap("Wishlist is empty") };
    };

    let updatedWishlist = wishlist.filter(func(item) { item.productId != productId });
    wishlists.add(caller, updatedWishlist);
  };

  public query ({ caller }) func getWishlist() : async [WishlistItem] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access wishlist");
    };

    switch (wishlists.get(caller)) {
      case (?wishlist) {
        wishlist.sort(WishlistItem.compareByAddedAt);
      };
      case (null) { [] };
    };
  };

  // Review Management

  public shared ({ caller }) func addReview(
    productId : ProductId,
    rating : Nat,
    comment : Text,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add reviews");
    };

    if (rating < 1 or rating > 5) {
      Runtime.trap("Rating must be between 1 and 5");
    };

    switch (products.get(productId)) {
      case (?_) {};
      case (null) { Runtime.trap("Product not found") };
    };

    let newReview = {
      productId;
      rating;
      comment;
      user = caller;
      createdAt = Time.now();
    };

    let currentReviews = switch (reviews.get(productId)) {
      case (?existingReviews) { existingReviews };
      case (null) { List.empty<Review>() };
    };

    currentReviews.add(newReview);
    reviews.add(productId, currentReviews);
  };

  public query ({ caller }) func getProductReviews(productId : ProductId) : async [Review] {
    switch (reviews.get(productId)) {
      case (?reviewsList) {
        reviewsList.toArray().sort(Review.compareByCreatedAt);
      };
      case (null) { [] };
    };
  };

  // Order Management (User Only)

  public shared ({ caller }) func placeOrder(paymentStatus : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can place orders");
    };

    let cart = switch (carts.get(caller)) {
      case (?existingCart) { existingCart };
      case (null) { Runtime.trap("Cart is empty") };
    };

    if (cart.size() == 0) {
      Runtime.trap("Cart is empty");
    };

    var total : Float = 0.0;
    for (item in cart.values()) {
      switch (products.get(item.productId)) {
        case (?product) {
          let itemPrice = switch (product.discount) {
            case (?discount) { product.price * (1.0 - discount / 100.0) };
            case (null) { product.price };
          };
          total += itemPrice * item.quantity.toFloat();
        };
        case (null) { Runtime.trap("Product not found in cart") };
      };
    };

    let newOrder = {
      products = cart;
      total;
      createdAt = Time.now();
      paymentStatus;
    };

    let userOrdersList = switch (orders.get(caller)) {
      case (?existingOrders) { existingOrders };
      case (null) { List.empty<UserOrder>() };
    };

    userOrdersList.add(newOrder);
    orders.add(caller, userOrdersList);

    // Clear cart after placing order
    carts.remove(caller);
  };

  public query ({ caller }) func getOrders() : async [UserOrder] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access orders");
    };

    switch (orders.get(caller)) {
      case (?ordersList) { ordersList.toArray() };
      case (null) { [] };
    };
  };

  public query ({ caller }) func getAllOrders() : async [(Principal, [UserOrder])] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };

    let resultIter = orders.entries().map(
      func((principal, ordersList)) {
        (principal, ordersList.toArray());
      }
    );
    resultIter.toArray();
  };
};
