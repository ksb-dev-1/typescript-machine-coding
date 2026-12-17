function promisify<T>(
  func: (...args: any[]) => void,
): (this: any, ...args: any[]) => Promise<T> {
  return function (...args) {
    return new Promise<T>((resolve, reject) => {
      func.call(this, ...args, (err: unknown, value: T) => {
        if (err) {
          reject(err);
        } else {
          resolve(value);
        }
      });
    });
  };
}

function foo(
  url: string,
  options: object,
  callback: (err: unknown, data?: object) => void,
) {
  setTimeout(() => {
    callback(null, {
      url,
      options,
      message: "Success!",
    });
  }, 1000);
}

const promisifiedFoo = promisify<object>(foo);

try {
  const data = await promisifiedFoo("https://example.com", { foo: 1 });
  console.log("Result:", data);
} catch (error) {
  console.log("Error:", error);
}

/*

function getUser(id: number, callback: (err: unknown, value?: string) => void) {
  setTimeout(() => {
    if (id === 1) {
      callback(null, "John");
    } else {
      callback("User not found");
    }
  }, 500);
}

const getUserPromise = promisify<string>(getUser);
console.log(getUserPromise);

getUserPromise(1)
  .then((user) => {
    console.log(user);
  })
  .catch((error) => {
    console.log(error);
  });

  */
