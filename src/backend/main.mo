import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Iter "mo:core/Iter";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compareByTimestamp(a : ContactSubmission, b : ContactSubmission) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  type FreeCallSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    timestamp : Time.Time;
  };

  module FreeCallSubmission {
    public func compareByTimestamp(a : FreeCallSubmission, b : FreeCallSubmission) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  var nextId = 0;
  let contactSubmissions = Map.empty<Text, ContactSubmission>();
  let freeCallSubmissions = Map.empty<Text, FreeCallSubmission>();

  public shared ({ caller }) func submitContact(name : Text, email : Text, phone : Text, message : Text) : async () {
    let submissionId = nextId.toText();
    nextId += 1;

    let submission : ContactSubmission = {
      name;
      email;
      phone;
      message;
      timestamp = Time.now();
    };

    contactSubmissions.add(submissionId, submission);
  };

  public shared ({ caller }) func requestFreeCall(name : Text, email : Text, phone : Text) : async () {
    let submissionId = nextId.toText();
    nextId += 1;

    let submission : FreeCallSubmission = {
      name;
      email;
      phone;
      timestamp = Time.now();
    };

    freeCallSubmissions.add(submissionId, submission);
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray().sort(ContactSubmission.compareByTimestamp);
  };

  public query ({ caller }) func getAllFreeCallSubmissions() : async [FreeCallSubmission] {
    freeCallSubmissions.values().toArray().sort(FreeCallSubmission.compareByTimestamp);
  };
};
