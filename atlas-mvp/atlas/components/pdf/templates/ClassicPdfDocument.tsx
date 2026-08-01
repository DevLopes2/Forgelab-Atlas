import { Document, Page, View, Text, Image, StyleSheet } from "@react-pdf/renderer";
import { Budget } from "@/lib/types";
import { itemTotal, subtotal, total } from "@/lib/calculations";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#14151A",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
    paddingBottom: 16,
    borderBottom: "1.5px solid #14151A",
  },
  logo: { width: 48, height: 48, objectFit: "contain", marginBottom: 6 },
  providerName: { fontSize: 14, fontFamily: "Helvetica-Bold" },
  smallText: { fontSize: 9, color: "#6B7280", marginTop: 2 },
  budgetTitleBlock: { alignItems: "flex-end" },
  budgetTitle: { fontSize: 16, fontFamily: "Helvetica-Bold", letterSpacing: 0.5 },
  twoColRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20, gap: 16 },
  col: { flex: 1 },
  sectionLabel: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: "#6B7280",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  bodyText: { fontSize: 10, marginBottom: 2 },
  table: { marginTop: 4, borderTop: "1px solid #E6E4DD" },
  tableHeaderRow: {
    flexDirection: "row",
    backgroundColor: "#FAFAF7",
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderBottom: "1px solid #E6E4DD",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderBottom: "1px solid #E6E4DD",
  },
  th: { fontSize: 8, fontFamily: "Helvetica-Bold", color: "#6B7280", textTransform: "uppercase" },
  colService: { flex: 3 },
  colQty: { flex: 1, textAlign: "right" },
  colUnit: { flex: 1.4, textAlign: "right" },
  colTotal: { flex: 1.4, textAlign: "right" },
  itemDescription: { fontSize: 8.5, color: "#6B7280", marginTop: 2 },
  totalsBlock: { marginTop: 12, alignItems: "flex-end" },
  totalsRow: { flexDirection: "row", justifyContent: "space-between", width: 200, marginBottom: 4 },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 200,
    marginTop: 4,
    paddingTop: 8,
    borderTop: "1.5px solid #14151A",
  },
  grandTotalLabel: { fontSize: 11, fontFamily: "Helvetica-Bold" },
  grandTotalValue: { fontSize: 13, fontFamily: "Helvetica-Bold" },
  extraSection: { marginTop: 24, flexDirection: "row", gap: 16 },
  extraCol: { flex: 1, backgroundColor: "#FAFAF7", padding: 10, borderRadius: 4 },
  notes: { marginTop: 16, fontSize: 9, color: "#6B7280" },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 40,
    right: 40,
    textAlign: "center",
    fontSize: 8,
    color: "#9CA3AF",
  },
});

interface Props {
  budget: Budget;
}

export function ClassicPdfDocument({ budget }: Props) {
  const { provider, client, meta, items, extra } = budget;

  return (
    <Document title={`Orcamento ${meta.number || ""}`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.headerRow}>
          <View>
            {provider.logo && <Image src={provider.logo} style={styles.logo} />}
            <Text style={styles.providerName}>{provider.name || "Seu nome ou empresa"}</Text>
            {provider.phone ? <Text style={styles.smallText}>{provider.phone}</Text> : null}
            {provider.email ? <Text style={styles.smallText}>{provider.email}</Text> : null}
            {provider.address ? <Text style={styles.smallText}>{provider.address}</Text> : null}
          </View>
          <View style={styles.budgetTitleBlock}>
            <Text style={styles.budgetTitle}>ORÇAMENTO</Text>
            <Text style={styles.smallText}>Nº {meta.number || "-"}</Text>
            {meta.date ? <Text style={styles.smallText}>Data: {formatDate(meta.date)}</Text> : null}
            {meta.validUntil ? <Text style={styles.smallText}>Válido até: {formatDate(meta.validUntil)}</Text> : null}
          </View>
        </View>

        <View style={styles.twoColRow}>
          <View style={styles.col}>
            <Text style={styles.sectionLabel}>Cliente</Text>
            <Text style={styles.bodyText}>{client.name || "Nome do cliente"}</Text>
            {client.phone ? <Text style={styles.bodyText}>{client.phone}</Text> : null}
          </View>
        </View>

        <Text style={styles.sectionLabel}>Serviços</Text>
        <View style={styles.table}>
          <View style={styles.tableHeaderRow}>
            <Text style={[styles.th, styles.colService]}>Serviço</Text>
            <Text style={[styles.th, styles.colQty]}>Qtd</Text>
            <Text style={[styles.th, styles.colUnit]}>Valor unit.</Text>
            <Text style={[styles.th, styles.colTotal]}>Total</Text>
          </View>
          {items.map((item) => (
            <View style={styles.tableRow} key={item.id}>
              <View style={styles.colService}>
                <Text style={styles.bodyText}>{item.name || "Serviço"}</Text>
                {item.description ? <Text style={styles.itemDescription}>{item.description}</Text> : null}
              </View>
              <Text style={[styles.bodyText, styles.colQty]}>{item.quantity}</Text>
              <Text style={[styles.bodyText, styles.colUnit]}>{formatCurrency(item.unitPrice)}</Text>
              <Text style={[styles.bodyText, styles.colTotal]}>{formatCurrency(itemTotal(item))}</Text>
            </View>
          ))}
        </View>

        <View style={styles.totalsBlock}>
          <View style={styles.totalsRow}>
            <Text style={styles.bodyText}>Subtotal</Text>
            <Text style={styles.bodyText}>{formatCurrency(subtotal(items))}</Text>
          </View>
          <View style={styles.grandTotalRow}>
            <Text style={styles.grandTotalLabel}>Total</Text>
            <Text style={styles.grandTotalValue}>{formatCurrency(total(items))}</Text>
          </View>
        </View>

        {(extra.deadline || extra.paymentMethod) && (
          <View style={styles.extraSection}>
            {extra.deadline ? (
              <View style={styles.extraCol}>
                <Text style={styles.sectionLabel}>Prazo de execução</Text>
                <Text style={styles.bodyText}>{extra.deadline}</Text>
              </View>
            ) : null}
            {extra.paymentMethod ? (
              <View style={styles.extraCol}>
                <Text style={styles.sectionLabel}>Forma de pagamento</Text>
                <Text style={styles.bodyText}>{extra.paymentMethod}</Text>
              </View>
            ) : null}
          </View>
        )}

        {extra.notes ? (
          <View style={styles.notes}>
            <Text style={styles.sectionLabel}>Observações</Text>
            <Text style={styles.bodyText}>{extra.notes}</Text>
          </View>
        ) : null}

        <Text style={styles.footer}>Orçamento gerado com Atlas · ForgeLab</Text>
      </Page>
    </Document>
  );
}
