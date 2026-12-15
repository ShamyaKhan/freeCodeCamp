const equipmentLedger = {
  1: {
    type: "PC",
    status: "CheckedOut",
    borrower: { name: "John Smith", email: "john@acme.org" },
    dueDate: "11/30/2025",
  },
  2: {
    type: "Laptop",
    status: "CheckedIn",
    borrower: { name: "", email: "" },
    dueDate: "",
  },
  3: {
    type: "Laptop",
    status: "CheckedOut",
    borrower: { name: "Jane Doe", email: "jane@acme.org" },
    dueDate: "10/31/2025",
  },
  4: {
    type: "iPad",
    status: "CheckedIn",
    borrower: { name: "", email: "" },
    dueDate: "",
  },
};

function serializeLedger(ledger) {
  return JSON.stringify(ledger);
}

function loadLedger(json) {
  return JSON.parse(json);
}

function checkoutDevice(ledger, assetTag, borrower) {
  if (!Object.prototype.hasOwnProperty.call(ledger, assetTag)) {
    return {
      ledger: ledger,
      message: `Device ${assetTag} was not found.`,
    };
  }

  if (ledger[assetTag].status === "CheckedOut") {
    return {
      ledger: ledger,
      message: `Device ${assetTag} is already checked out.`,
    };
  }

  const updatedLedger = loadLedger(serializeLedger(ledger));

  updatedLedger[assetTag].borrower.name = borrower.name;
  updatedLedger[assetTag].borrower.email = borrower.email;
  updatedLedger[assetTag].status = "CheckedOut";

  return {
    ledger: updatedLedger,
    message: `Device ${assetTag} has been checked out to ${borrower.name}.`,
  };
}

function checkinDevice(ledger, assetTag) {
  if (!Object.prototype.hasOwnProperty.call(ledger, assetTag)) {
    return {
      ledger: ledger,
      message: `Device ${assetTag} was not found.`,
    };
  }

  const updatedLedger = loadLedger(serializeLedger(ledger));

  updatedLedger[assetTag].borrower.name = "";
  updatedLedger[assetTag].borrower.email = "";
  updatedLedger[assetTag].dueDate = "";
  updatedLedger[assetTag].status = "CheckedIn";

  return {
    ledger: updatedLedger,
    message: `Device ${assetTag} has been checked in successfully.`,
  };
}

// Converts M/D/YYYY into YYYYMMDD for reliable comparison.
function dateToSortableNumber(dateString) {
  const [month, day, year] = dateString.split("/");

  return Number(year) * 10000 + Number(month) * 100 + Number(day);
}

function listOverdueDevices(ledger, today) {
  const todayNumber = dateToSortableNumber(today);

  return Object.values(ledger)
    .filter((device) => {
      return (
        device.status === "CheckedOut" &&
        device.dueDate !== "" &&
        dateToSortableNumber(device.dueDate) < todayNumber
      );
    })
    .sort((a, b) => {
      return dateToSortableNumber(a.dueDate) - dateToSortableNumber(b.dueDate);
    });
}
