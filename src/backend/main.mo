import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Principal "mo:core/Principal";

actor {
  type CustomerInfo = {
    fullName : Text;
    address : Text;
    phoneNumber : Text;
    email : Text;
    sareePreferences : Text;
  };

  let customerInfos = Map.empty<Principal, CustomerInfo>();

  public shared ({ caller }) func submitCustomerInfo(
    fullName : Text,
    address : Text,
    phoneNumber : Text,
    email : Text,
    sareePreferences : Text,
  ) : async () {
    if (customerInfos.containsKey(caller)) {
      Runtime.trap("Customer info already submitted");
    };
    let info : CustomerInfo = {
      fullName;
      address;
      phoneNumber;
      email;
      sareePreferences;
    };
    customerInfos.add(caller, info);
  };

  public query ({ caller }) func hasSubmittedInfo() : async Bool {
    customerInfos.containsKey(caller);
  };

  public query ({ caller }) func getSubmittedCustomerInfo() : async CustomerInfo {
    switch (customerInfos.get(caller)) {
      case (null) {
        Runtime.trap("No customer info submitted by caller");
      };
      case (?info) { info };
    };
  };

  public shared ({ caller }) func updateSubmittedCustomerInfo(
    fullName : Text,
    address : Text,
    phoneNumber : Text,
    email : Text,
    sareePreferences : Text,
  ) : async () {
    if (not customerInfos.containsKey(caller)) {
      Runtime.trap("Customer info does not exist for caller");
    };
    let updatedInfo : CustomerInfo = {
      fullName;
      address;
      phoneNumber;
      email;
      sareePreferences;
    };
    customerInfos.add(caller, updatedInfo);
  };

  public query ({ caller }) func deleteCustomerInfo() : async () {
    if (not customerInfos.containsKey(caller)) { Runtime.trap("Customer info does not exist for caller") };
    customerInfos.remove(caller);
  };

  public query ({ caller }) func getAllCustomers() : async [CustomerInfo] {
    customerInfos.values().toArray();
  };

  public query ({ caller }) func getCustomerCount() : async Nat {
    customerInfos.size();
  };
};
