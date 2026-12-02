package com.tokoretail.service;

import com.tokoretail.exception.InsufficientStockException;
import com.tokoretail.exception.ProductNotFoundException;
import com.tokoretail.model.Category;
import com.tokoretail.model.Product;

import java.util.ArrayList;

/**
 * Layanan pengelolaan data produk: tambah, cari, dan ubah stok.
 * Semua produk disimpan di memori dalam sebuah ArrayList.
 */
public class ProductService {
    private static final String ID_PREFIX = "P";

    private ArrayList<Product> products;

    public ProductService() {
        this.products = new ArrayList<>();
    }

    /**
     * Menambahkan produk baru setelah divalidasi.
     *
     * @throws IllegalArgumentException jika ID duplikat, harga <= 0, atau stok < 0
     */
    public void addProduct(Product product) {
        if (product.getPrice() <= 0) {
            throw new IllegalArgumentException("Harga harus lebih dari 0.");
        }
        if (product.getStock() < 0) {
            throw new IllegalArgumentException("Stok tidak boleh negatif.");
        }
        if (existsById(product.getId())) {
            throw new IllegalArgumentException("ID " + product.getId() + " sudah dipakai.");
        }
        products.add(product);
    }

    /** Membuat ID produk berikutnya, misalnya P019, yang belum dipakai. */
    public String generateNextId() {
        int number = products.size() + 1;
        String candidate = String.format("%s%03d", ID_PREFIX, number);
        while (existsById(candidate)) { // geser nomor sampai menemukan ID kosong
            number++;
            candidate = String.format("%s%03d", ID_PREFIX, number);
        }
        return candidate;
    }

    public ArrayList<Product> getAllProducts() {
        return products;
    }

    /**
     * Mencari produk berdasarkan ID (tidak membedakan huruf besar/kecil).
     *
     * @throws ProductNotFoundException jika ID tidak ada
     */
    public Product findById(String id) throws ProductNotFoundException {
        for (Product product : products) {
            if (product.getId().equalsIgnoreCase(id.trim())) {
                return product;
            }
        }
        throw new ProductNotFoundException(id);
    }

    /** Pencarian nama secara case-insensitive dengan pola "mengandung". */
    public ArrayList<Product> searchByName(String keyword) {
        ArrayList<Product> result = new ArrayList<>();
        String lowerKeyword = keyword.toLowerCase();
        for (Product product : products) {
            if (product.getName().toLowerCase().contains(lowerKeyword)) {
                result.add(product);
            }
        }
        return result;
    }

    public ArrayList<Product> searchByCategory(Category category) {
        ArrayList<Product> result = new ArrayList<>();
        for (Product product : products) {
            if (product.getCategory() == category) {
                result.add(product);
            }
        }
        return result;
    }

    /**
     * Menambah stok produk secara manual (restock).
     *
     * @throws ProductNotFoundException jika ID tidak ada
     */
    public Product updateStock(String id, int qty) throws ProductNotFoundException {
        if (qty <= 0) {
            throw new IllegalArgumentException("Jumlah stok tambahan harus lebih dari 0.");
        }
        Product product = findById(id);
        product.addStock(qty);
        return product;
    }

    /**
     * Mengurangi stok produk setelah divalidasi.
     *
     * @throws ProductNotFoundException   jika ID tidak ada
     * @throws InsufficientStockException jika stok tidak cukup
     */
    public void reduceStock(String id, int qty) throws ProductNotFoundException, InsufficientStockException {
        Product product = findById(id);
        validateStock(product, qty);
        product.reduceStock(qty);
    }

    /** Memastikan stok produk cukup untuk jumlah yang diminta. */
    public void validateStock(Product product, int requestedQty) throws InsufficientStockException {
        if (requestedQty > product.getStock()) {
            throw new InsufficientStockException(product.getName(), requestedQty, product.getStock());
        }
    }

    private boolean existsById(String id) {
        for (Product product : products) {
            if (product.getId().equalsIgnoreCase(id)) {
                return true;
            }
        }
        return false;
    }
}
