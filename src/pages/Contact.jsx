import { useState } from "react";
import emailjs from "@emailjs/browser";
const Contact = () => {
  const [loading, setLoading] = useState(false);
  // cara lain form data handling selain value dan onchange
  const [formData, setFormData] = useState({
    name: "",
    wa: "",
    pesan: "",
  });
  // ---

  // const [name, setName] = useState(""); // nilai awal state yang akan diatur
  // const [wa, setWa] = useState("");
  // const [pesan, setPesan] = useState("");

  // useEffect(() => {
  //   console.log(name);
  // }, [name]);

  const handleChange = (e) => {
    //destructure
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    emailjs
      .send(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        {
          name: formData.name,
          from_phone: formData.wa,
          message: formData.pesan,
        },
        import.meta.env.VITE_PUBLIC_KEY
      )
      .then(
        () => {
          alert("Pesan Berhasil dikirim");
          setFormData({ name: "", wa: "", pesan: "" });
        },
        (error) => {
          console.log(error);
          alert("Terjadi Kesalahan");
          setLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="contact-container">
      <h1>Hubungi Saya</h1>
      <form className="contact-wrapper" onSubmit={handleSubmit}>
        <div className="form-wrapper">
          <label htmlFor="nameInput">Nama</label>
          <input
            type="text"
            id="nameInput"
            placeholder="Nama Lengkap"
            name="name"
            value={formData.name || ""}
            onChange={handleChange}
          />
        </div>
        <div className="form-wrapper">
          <label htmlFor="phone">No Whatsapp</label>
          <input
            type="text"
            id="phone"
            placeholder="No Whatsapp"
            name="wa"
            value={formData.wa || ""}
            onChange={handleChange}
          />
        </div>
        <div className="form-wrapper">
          <label htmlFor="pesan">Pesan</label>
          <textarea
            name="pesan"
            id="pesan"
            rows="7"
            placeholder="Pesan"
            value={formData.pesan || ""}
            onChange={handleChange}
          ></textarea>
        </div>
        <button disabled={loading}>Kirim</button>
      </form>
    </section>
  );
};
export default Contact;
