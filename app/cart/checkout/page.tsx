import Link from "next/link";

export default function CheckoutPage() {
  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: "24px 16px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>
        Checkout
      </h1>

      <p style={{ marginBottom: 16 }}>
        This page didn’t exist yet, so clicking “Checkout” had nowhere to
        navigate.
      </p>

      <div style={{ display: "flex", gap: 12 }}>
        <Link
          href="/cart"
          style={{
            padding: "10px 14px",
            border: "1px solid #ddd",
            borderRadius: 8,
          }}
        >
          Back to cart
        </Link>

        <Link
          href="/"
          style={{
            padding: "10px 14px",
            border: "1px solid #ddd",
            borderRadius: 8,
          }}
        >
          Continue shopping
        </Link>
      </div>
    </main>
  );
}
