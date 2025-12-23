import SafeAreaWrapper from "@/components/common/SafeAreaWrapper";
import EpsonPrinterDiscovery from "@/components/printer/EpsonPrinterDiscovery";
import React from "react";

export default function PrinterEpsonPage() {
  return (
    <SafeAreaWrapper>
      <EpsonPrinterDiscovery />
    </SafeAreaWrapper>
  );
}
