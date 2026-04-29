from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service

from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


def test_successful_login():

    driver = webdriver.Chrome()
    driver.get("http://localhost:5173")

    wait = WebDriverWait(driver, 5)

    try:

        name_input = wait.until(
            EC.presence_of_element_located(
                (By.CSS_SELECTOR, 'input[type="text"]'))
        )
        password_input = driver.find_element(
            By.CSS_SELECTOR, 'input[type="password"]')

        name_input.send_keys("admin")
        password_input.send_keys("admin123")

        driver.find_element(By.TAG_NAME, "button").click()

        message_element = wait.until(
            EC.presence_of_element_located((By.TAG_NAME, "p"))
        )

        message = message_element.text

        assert message == "login successfully"

    finally:
        driver.quit()


def test_unsuccessful_login():
    # Setup browser
    driver = webdriver.Chrome()
    driver.get("http://localhost:5173")

    wait = WebDriverWait(driver, 5)

    try:

        name_input = wait.until(
            EC.presence_of_element_located(
                (By.CSS_SELECTOR, 'input[type="text"]'))
        )
        password_input = driver.find_element(
            By.CSS_SELECTOR, 'input[type="password"]')

        name_input.send_keys("admin")
        password_input.send_keys("admin1234")

        driver.find_element(By.TAG_NAME, "button").click()

        message_element = wait.until(
            EC.presence_of_element_located((By.TAG_NAME, "p"))
        )

        message = message_element.text

        assert message == "invalid password or name"

    finally:
        driver.quit()


test_successful_login()
test_unsuccessful_login()
