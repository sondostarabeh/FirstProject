import mongoose from 'mongoose';

const classSchema = new mongoose.Schema({
  title:       { type: String, required: [true, "titlerequired"] },
  description: { type: String, required: [true, "descriptionrequired"] },
  image:       { type: String, required: [true, "imagerequired"] },
  place:       { type: String, required: [true, "placerequired"] },
  from_age:    { type: Number, required: [true, "fromagerequired"] },
  to_age:      { type: Number, required: [true, "toagerequired"] },
  price:       { type: String, required: [true, "pricerequired"] }
});

export default mongoose.model('Class', classSchema);