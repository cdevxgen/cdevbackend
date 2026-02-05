import { Gallery } from "../models/gallery.model.js";

// ✅ Get all gallery items
export const getGalleryItems = async (req, res) => {
  try {
    const items = await Gallery.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get single gallery item
export const getGalleryItem = async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);

    if (!item)
      return res.status(404).json({ message: "Gallery item not found" });

    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Create gallery item with multiple images
export const createGalleryItem = async (req, res) => {
  try {
    const { images, title, location, date, category, description } = req.body;

    if (!images || images.length === 0) {
      return res.status(400).json({ message: "Images are required" });
    }

    const newItem = new Gallery({
      images,
      title,
      location,
      date,
      category,
      description,
    });

    await newItem.save();

    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Update gallery item
export const updateGalleryItem = async (req, res) => {
  try {
    const updatedItem = await Gallery.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedItem)
      return res.status(404).json({ message: "Gallery item not found" });

    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Delete gallery item
export const deleteGalleryItem = async (req, res) => {
  try {
    const deletedItem = await Gallery.findByIdAndDelete(req.params.id);

    if (!deletedItem)
      return res.status(404).json({ message: "Gallery item not found" });

    res.json({ message: "Gallery item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
