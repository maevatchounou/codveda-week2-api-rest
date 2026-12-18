const express = require("express");
const router = express.Router();
const books = require("../data/books");

router.get("/", (req, res)=>{
    res.status(200).json({
        success: true,
        count : books.length,
        data : books
    });
});

router.get("/:id", (req, res)=>{
    const id = Number(req.params.id);
    const selectedBook = books.filter(book => book.id === id);
    if(selectedBook.length === 0){
        res.status(404).json({
            success: false,
            message: "Book not found"
        });
    } else {
        res.status(200).json({
            success: true,
            data: selectedBook
        });
    }
});

router.post("/", (req, res) => {
    const { title, author, year } = req.body;

    if (title && author && year) {
        const newId = books.length > 0
        ? Math.max(...books.map(b => b.id)) + 1
        : 1;

        const newBook = { id: newId, title, author, year };
        books.push(newBook);

        res.status(201).json({
            success: true,
            message: `Book with id ${newId} has been added successfully!`,
            data: newBook
        });
        
    }

    res.status(400).json({
        success: false,
        message: "title, author and year are required"
    });
});

router.put("/:id", (req, res) =>{
    const id=Number(req.params.id);
    let selectedBook = books.find(book => book.id === id);
    if (selectedBook){
        const { title, author, year } = req.body;
        if (title){
            selectedBook.title=title;
        }
        if(author){
            selectedBook.author=author;
        }
        if (year){
            selectedBook.year=year;
        }
        res.status(200).json({
            success: true,
            message: `Book with id ${id} has been updated successfully!`,
            data: selectedBook
        });

    }else{
        res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }
});

router.delete("/:id", (req, res) =>{
    const id = Number(req.params.id);
    const index = books.findIndex(book => book.id === id);
    if (index === -1){
        res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }
    books.splice(index, 1);
    res.status(200).json({
        success: true,
        message: `Book with id ${id} has been deleted successfully!`
    });

});

module.exports = router;