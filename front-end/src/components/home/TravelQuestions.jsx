const questions = [
  ["Can I board midway?", "Yes, choose an available boarding stop."],
  ["How do I get my ticket?", "Download the PDF from My bookings."],
  ["Can I book for others?", "Enter the lead passenger details."],
  ["Can I pay at the station?", "Choose Pay at station when booking."],
  ["Can I cancel?", "Manage cancellations in My bookings."],
];

export default function TravelQuestions() {
  return (
    <section className="sr-travel-questions" id="travel-questions">
      <div className="sr-container">
        <div className="sr-section-heading sr-light-heading">
          <h2>Travel questions</h2>
          <p>Everything to know before your journey.</p>
        </div>
        <div className="sr-travel-question-list">
          {questions.map(([question, answer]) => (
            <article className="sr-travel-question" key={question}>
              <strong>{question}</strong>
              <span>{answer}</span>
            </article>
          ))}
        </div>
        <a href="#booking" className="sr-button sr-button-lime">
          My bookings
        </a>
      </div>
    </section>
  );
}
