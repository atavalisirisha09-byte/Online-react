const Contact = () => {
  return (
    <div className="contact-box">
      <h1>Contact Me</h1>

      <form>
        <input
          type="text"
          placeholder="Name"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <textarea
          placeholder="Message"
        ></textarea>

        <button>
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;