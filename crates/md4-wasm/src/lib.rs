use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn guide_json(category: &str) -> String {
    md4_core::guide_json(category)
}

#[wasm_bindgen]
pub fn saved_count(ids_csv: &str) -> usize {
    md4_core::saved_count(ids_csv)
}

#[wasm_bindgen]
pub fn address() -> String {
    md4_core::ADDRESS.to_string()
}

#[wasm_bindgen]
pub fn tower_name() -> String {
    md4_core::NAME.to_string()
}
